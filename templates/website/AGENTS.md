# AGENTS.md

## Start here

This site is an empty, branded shell — build what your user asked for.
There is no demo to remove and no starter copy to delete.

- To add a feature, copy the matching example over it and customise it.
  Pages are files: `src/pages/index.astro` → `/`. A new page is a new file.
- This is a static site until you add a server route: pages prerender and
  `void.config.ts` declares no Worker bindings.
- Data: a server route opts out with `export const prerender = false` and
  reads `env.DB` from `cloudflare:workers`. Routes that need data also add
  the D1 binding in `void.config.ts` — see the `newsletter` example. Add
  `db/migrations/0001_<what>.sql` (never edit an applied migration).
- Rename or rebrand only in `brand.json`.
- Commit small. `bun run check` (install, typecheck, lint, tests) and
  `bun run build` must pass before anything ships; verify in a browser.

If your host gives you tools instead of a shell (Outer's MCP `check`,
`commit`, `ship`, `look_at_app`), use those: they run the same scripts, and
the host's own rules above this guide win.

## Which template?

- **Website** (this repo): content sites — landing pages, portfolios, blogs,
  event pages. Mostly static, prerendered HTML; Astro routing; islands for
  the interactive parts; at most one server route or two talking to D1.
- **App** (the `app` template): anything with accounts, live state,
  dashboards, or more than one database table.

- `src/styles/global.css` — `@layer ui-sdk, coatx` first, then
  `@ui-sdk/core/layer.css` (self-layered) + `coatx/styles.css` and a minimal
  reset (see the file header for why `web.css` stays out). `src/styles/layout.stylex.ts` —
  page chrome in StyleX, compiled by `@stylexjs/unplugin`.
- `src/pages/` → routes. Files, not config, are the router. `rss.xml.ts`
  → `/rss.xml`, `sitemap.xml.ts` → `/sitemap.xml`, `404.astro` → unknown
  URLs. List new pages in `sitemap.xml.ts`.
- `src/content/posts/*.md` + `src/content.config.ts` — the collection. Each
  post needs `title`, `description`, `date`; `draft: true` stays out of the
  build. Empty until the `blog` example adds posts.
- `src/lib/brand.ts` — reads `brand.json`; titles, initials, contrast. `src/lib/posts.ts` — post slugs
  (the `blog` example extends it). `src/lib/site.ts` — the public origin for feed/sitemap links.
- `src/islands/*.tsx` — interactive Ilha components, hydrated where the page says (`client:load`, `client:idle`,
  `client:visible`).
- `src/layouts/Base.astro` — wraps every page: head tags, header, footer.
- `src/styles/global.css` — import order (`@ui-sdk/core/layer.css` →
  `coatx/styles.css`) plus a minimal reset. `src/styles/layout.stylex.ts` —
  page chrome in StyleX, compiled by `@stylexjs/unplugin`.

An island is a plain Ilha component (same `atom`/`watch` rules as ever:
primitives at the top level, in the same order every render — never in
`if`, loops, callbacks, or after `await`). The page decides when it wakes:

```astro
---
import Signup from "../islands/Signup.tsx";
---

<Signup client:load />
```

- `client:load` — above the fold. `client:idle` or `client:visible` —
  below it. `client:only` — skip SSR, mount fresh.
- Island props are JSON only. **Never forward an Astro `<slot />` into an
  island** — Ilha components don't support slot forwarding.
- The island renders as static HTML first; `client:*` hydrates it in place.
  Until hydration, handlers don't exist — keep controls usable or disabled,
  never silently dead. Test with `renderHtml(Component)` from `ilha/test`.

## Content

Posts are Markdown with frontmatter; the collection schema is the contract
(`src/content.config.ts`). The feed and sitemap prerender too — both need
absolute links, so set `SITE_URL` when the site has its own domain. Images
go in `public/` and are referenced by absolute path (`/photo.jpg`).

## Prerender vs server routes

Pages prerender by default — no server runs for them. A route that needs
bindings opts out with `export const prerender = false` (without it, the
route renders once at build time, where bindings don't exist). Read
bindings only through `import { env } from "cloudflare:workers"`;
`Astro.locals.runtime.env` was removed in Astro 6 and throws at runtime.
Declare new bindings on `Cloudflare.Env` in `src/env.d.ts`. Keep server
routes few and small: one D1 database, one R2 bucket per site. Anything
shaped like an app belongs in the app template.

## Styling

coatx recipes first, StyleX for layout — never Tailwind, never daisyUI:

- One coatx recipe class per element (`button()`, `card()`, `badge()`,
  `separator()`, typography, `navigation-menu*`, `menu*`). Recipes return
  plain class strings: `class={button({ variant: "outline" })}` in Ilha JSX
  and Astro attributes alike.
- Headless behavior comes from `@ilha/ui-sdk` parts with one recipe per
  part — static classes keep SSR and hydration in sync. `class={(state) =>
  …}` callbacks stay available for JS-driven variants (e.g. `highlighted`).
- App-specific layout lives in `src/styles/*.stylex.ts` via `stylex.create`
  (compiled by `@stylexjs/unplugin` with `useCSSLayers: true`). `.astro` files
  use the exported plain class strings, never `stylex.props` directly —
  Astro frontmatter is not StyleX-transformed (https://ryuzcorp.com/vice/stack/styling).
- Brand tokens arrive as `themeStyle()` overrides on the themed root
  (`#vice-root`); `theme("light")` / `theme("dark")` scope the mode. The
  `ThemeToggle` island swaps the mode classes (listed in the root's data
  attributes) and persists to `localStorage`; the pre-paint script in
  `Base.astro` applies the saved mode before first paint. Never hardcode a
  second palette.
- CSS order: `global.css` declares `@layer ui-sdk, coatx;` first, loads the
  `@ui-sdk/core/layer.css` base (self-layered) and coatx nested
  (`layer(coatx)`); app StyleX CSS loads after and always wins
  (https://ryuzcorp.com/vice/stack/styling — never rely
  on matching `priorityN` names across compiles). Never import
  `@ui-sdk/core/web.css`.

## Phones first

Every page must work at 360px wide before it looks good on desktop: keep
`charset` + `viewport` first in `head`; stack by default, spread out from
`sm:`-equivalent breakpoints up; no fixed widths wider than the screen;
generous tap targets and full-width inputs; `min-height: 100dvh` shell.
The header shows the `navigation-menu` links on roomy screens and the
`MobileNav` menu island below them on phones.

## cello

`session: false` in `astro.config.mjs` opts out of Astro sessions so the
build declares no SESSION KV namespace. No Workers AI, Vectorize, or Cache
bindings. No module-scope state across requests; prerendered pages are
static and server routes read fresh state per request. No outbound traffic
to loopback, private ranges, link-local, or metadata addresses; SMTP ports
25/465/587 are blocked — send mail through an HTTP API with a secret.
Stream large downloads instead of buffering them.

## D1

`env.DB` is on by default; the host provisions it on first deploy. Schema
changes ride the deploy as committed files in `db/migrations/` (`void db
generate` writes `NNNN_name.sql`): pending migrations apply before the new
code goes live, and a failing migration fails the deploy. Never edit an
applied migration — add a new one, expanding first (new tables, nullable
columns), because the migration runs while the old code serves.
`prepare()` takes one statement; `bind(...)` fills `?`.

## Brand

`brand.json` is the one place naming the site. The build renders it into
the head tags, header, footer, favicon, and OG card (`scripts/brand.mjs`
draws them at config load). After changing it, ship again so the deploy picks it up.
Free sites show an `outer.now` badge: this layout keeps nothing fixed at
the bottom, so there is nothing to clear — fixed bottom UI you add (cookie
bars, toasts) must offset with `var(--outer-badge-space, 0px)`. Never hide
or restyle `#outer-badge`.

## Deploy

Shipping builds the site: prerendered pages and a root `dist/wrangler.json`
derived from the adapter output — `dist/server/wrangler.json` once a server
route exists (`prerender = false`), otherwise `dist/client/wrangler.json`.
With no server route there is no Worker bundle and no `main` to look for.
The host deploys `dist/` with cello. Never hand-write `dist/wrangler.json`
and never commit `.void-wrangler.jsonc` (generated from `void.config.ts`).

## Page text

No strong profanity in page text, seed data, or SQL string literals — the
pre-live gate reads rendered text and literals, and a blocked deploy never
goes live. Fix the flagged lines and commit again.
