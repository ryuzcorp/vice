import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import cloudflare from "@astrojs/cloudflare";
import { vite as stylexVite } from "@stylexjs/unplugin";
import { defineConfig } from "astro/config";
import ilha from "@ilha/astro";
import { voidPlugin } from "void";

import { writeBrandAssets } from "./scripts/brand.mjs";

// `astro dev` never runs Vite's `transformIndexHtml`, which is where
// `@stylexjs/unplugin` injects its dev stylesheet + runtime (see
// `node_modules/@stylexjs/unplugin/lib/vite.js`: `transformIndexHtml`
// only handles plain-Vite `index.html`). Without it, dev-mode StyleX
// rules are collected but never reach the page. Load the plugin's own
// runtime module on every page in dev instead: it pulls the collected
// CSS from `/virtual:stylex.css` (served by the plugin's dev middleware)
// into a `<style>` tag and refreshes it over HMR. Builds are unaffected
// (this only runs for `command === "dev"`, and prod CSS is a real file).
const stylexDevCss = () => ({
  name: "vice:stylex-dev-css",
  hooks: {
    "astro:config:setup": ({ command, injectScript }) => {
      if (command === "dev") {
        injectScript("page", 'import "virtual:stylex:runtime";');
      }
    },
  },
});

// The brand in one place: `brand.json` names the site. Regenerate the
// favicon and OG card from it on every load, so the committed static files
// are gone and the icons always match the name and accent.
writeBrandAssets();

/** Top-level keys `cello deploy` accepts. An unknown key stops the deploy,
 * so anything the Cloudflare adapter emits outside this set is dropped,
 * never passed through. Keep this ⊆ Outer's ACCEPTED_CONFIG_KEYS
 * (crates/outer/src/deploy/pipeline.rs): the deploy-root config the site
 * deploys with must validate there. */
const CELLO_KEYS = [
  "$schema",
  "name",
  "main",
  "compatibility_date",
  "compatibility_flags",
  "durable_objects",
  "migrations",
  "assets",
  "services",
  "triggers",
  "vars",
  "d1_databases",
  "kv_namespaces",
  "queues",
  "workflows",
  "r2_buckets",
];

/** Write the deploy-root `dist/wrangler.json` cello deploys, derived from the
 * adapter's own wrangler output (never handwritten): `main` rewrites to
 * deploy-root-relative `server/…`, the asset directory to `client`, and
 * `vars` to `{}` (Outer patches the site's real env at deploy time).
 * `run_worker_first` stays unset: assets serve first, which suits a
 * mostly-static site (prerendered pages come straight from the asset layer;
 * only `/api/*` reaches the Worker). cello refuses
 * `dist/client/.assetsignore` outright, so it is removed — its entries need
 * no replacement (`wrangler.json` is cello's config surface, never an
 * asset). D1's `migrations_dir` resolves back to the repo folder, like the
 * app template: Void 1.12+ passes the declared dir through verbatim
 * (already relative to the site root), while older adapters rewrote it
 * relative to `dist/server/` (`../../db/migrations`) — wrong relative to
 * this deploy root. Prefer the verbatim dir when it points at a real
 * folder, otherwise resolve it back against the deploy root.
 * A build with no server routes emits no Worker — the adapter leaves its
 * config next to the assets instead (`dist/client/wrangler.json`). That is
 * the shell's normal shape (and the `blog`/`landing` examples'): derive the
 * same keys from it with no `main`; assets serve everything, and the first
 * `prerender = false` route (see the `newsletter` example) restores the
 * Worker on the next build. Runs on `astro:build:done`, after the adapter
 * has written its config. */
const emitCelloConfig = () => ({
  name: "cello-config",
  hooks: {
    "astro:build:done": ({ dir }) => {
      const client = typeof dir === "string" && !dir.startsWith("file:") ? dir : fileURLToPath(dir);
      const dist = path.resolve(client, "..");

      rmSync(path.join(dist, "client", ".assetsignore"), { force: true });

      let adapter;
      let adapterMain = null;
      // The adapter writes its paths relative to its own config file: next
      // to the Worker bundle (`dist/server/`) when one exists, next to the
      // deploy root (`dist/`) in a fully static build.
      let configDir = dist;
      try {
        adapter = JSON.parse(readFileSync(path.join(dist, "server", "wrangler.json"), "utf-8"));
        adapterMain =
          typeof adapter["main"] === "string" && adapter["main"] ? adapter["main"] : "entry.mjs";
        configDir = path.join(dist, "server");
      } catch {
        // No Worker bundle: derive from the adapter's static config instead.
        adapter = JSON.parse(readFileSync(path.join(dist, "client", "wrangler.json"), "utf-8"));
      }

      const adapterAssets =
        typeof adapter["assets"] === "object" && adapter["assets"] !== null
          ? adapter["assets"]
          : {};

      const config = {};
      for (const key of CELLO_KEYS) {
        if (key in adapter) {
          config[key] = adapter[key];
        }
      }

      if (adapterMain) {
        config["main"] = `server/${adapterMain}`;
      }
      config["assets"] = { ...adapterAssets, directory: "client" };

      // D1 is keyed by name: every entry carries the repo's migrations
      // folder (`db/migrations`, where `void db generate` writes) so Outer,
      // cello and `void db` agree. Prefer the verbatim dir when it points
      // at a real folder under the site root (Void 1.12+ passes the
      // declared dir through); otherwise resolve an adapter-relative dir
      // back against the deploy root. A missing value would mean Void's
      // default `migrations`, which does not exist — fall back to the
      // template convention.
      if (Array.isArray(config["d1_databases"])) {
        for (const entry of config["d1_databases"]) {
          if (typeof entry === "object" && entry !== null) {
            const raw = entry["migrations_dir"];
            let dir = "db/migrations";
            if (typeof raw === "string" && raw) {
              // Canonical posix form first, so equivalent spellings
              // (`./db/migrations`, `db/migrations/`) reach the verbatim
              // branch; normalize keeps a leading `..`, which the guard rejects.
              const posix = path.posix
                .normalize(raw.split(path.sep).join("/"))
                .replace(/^(\.\/)+/, "")
                .replace(/\/+$/, "");
              const segments = posix.split("/");
              const clean =
                Boolean(posix) &&
                !posix.startsWith("../") &&
                posix !== ".." &&
                segments.every((s) => s && s !== "." && s !== "..");
              const root = path.resolve(dist, "..");
              if (clean && existsSync(path.join(root, posix))) {
                dir = posix;
              } else {
                const rel = path.relative(dist, path.resolve(configDir, raw));
                const relPosix = rel.split(path.sep).join("/");
                const relSegments = relPosix.split("/");
                if (
                  relPosix &&
                  !relPosix.startsWith("../") &&
                  relPosix !== ".." &&
                  relSegments.every((s) => s && s !== "." && s !== "..")
                ) {
                  dir = relPosix;
                }
              }
            }
            entry["migrations_dir"] = dir;
          }
        }
      }

      config["vars"] = {};
      writeFileSync(path.join(dist, "wrangler.json"), `${JSON.stringify(config, null, 2)}\n`);
    },
  },
});

// Astro + Ilha islands, deployed the Void way. `voidPlugin()` gives the
// build Void's resource detection (D1/KV/R2 bindings, migrations); the
// Cloudflare adapter reads its wrangler config from
// `./.void-wrangler.jsonc` (generated from `void.config.ts`, gitignored —
// never commit it) and emits the Worker + static assets into `dist/`.
// `session: false` opts out of Astro sessions so the adapter does not
// declare a SESSION KV namespace the site never uses; if the site needs
// sessions later, drop this and declare the KV namespace in
// `void.config.ts`.
// Prerendering splits by command. Builds use `"node"`: Outer's build
// sandbox can't run workerd (the build hangs at "prerendering static
// routes"). Dev uses `"workerd"`: Void's generated `src/middleware.ts`
// (the `/__void` dev-trigger interceptor, written on every dev start)
// statically imports `cloudflare:workers`, which only resolves when the
// workerd runtime backs the render — under `"node"`, dev 500s on every
// page with `Failed to load url cloudflare:workers` (void 1.12–1.13,
// `@astrojs/cloudflare` 14; reproducible on the untouched template).
// Server routes (`prerender = false`) run in the Worker runtime as usual
// either way. (`astro dev` sets `NODE_ENV=development`, `astro build`
// sets `production`, so this tracks the command, not user env.)
// `build.format: "file"` writes `blog.html` and `blog/hello.html` (not
// `blog/index.html`), and `trailingSlash: "never"` keeps every link and
// route on the no-slash spelling. Outer's runtime serves `/blog` from
// `blog.html` reliably; folder indexes behind `/blog/` don't resolve there.
export default defineConfig({
  output: "static",
  trailingSlash: "never",
  build: { format: "file" },
  session: false,
  adapter: cloudflare({
    configPath: "./.void-wrangler.jsonc",
    prerenderEnvironment: process.env.NODE_ENV === "production" ? "node" : "workerd",
  }),
  integrations: [ilha(), stylexDevCss(), emitCelloConfig()],
  vite: {
    // App styles compile with StyleX (`useCSSLayers: true` keeps the
    // app's own `priority1..7` top-level — after coatx's nested ones, so
    // app rules always win; see https://ryuzcorp.com/vice/stack/styling). The
    // plugin transforms every imported `.ts`/`.tsx` module, so layout
    // styles live in `src/styles/*.stylex.ts` (not in `.astro`
    // frontmatter) and islands are transformed like any other module.
    plugins: [
      voidPlugin(),
      stylexVite({ dev: process.env.NODE_ENV !== "production", useCSSLayers: true }),
    ],
    build: {
      // No sourcemaps in production builds: cello uploads all of dist/,
      // so maps would ship to every deploy for no benefit.
      sourcemap: false,
    },
  },
});
