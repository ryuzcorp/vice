#!/usr/bin/env bun
// Bundle create-vice: copy ../../templates and ../../examples into the
// package (minus installs, build output, and lockfiles) so a version of
// the CLI is a version of the stack, then bundle src/cli.ts to dist.
import { chmod, cp, mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";

const PKG = import.meta.dir;
const ROOT = path.resolve(PKG, "..", "..");

const SKIP_DIRS: Record<string, true> = {
  node_modules: true,
  dist: true,
  out: true,
  ".astro": true,
  ".cache": true,
  ".cloudflare": true,
  ".wrangler": true,
  coverage: true,
  ".void": true,
  ".vite-hooks": true,
  ".git": true,
};
const SKIP_FILES: Record<string, true> = {
  "bun.lock": true,
  "bun.lockb": true,
  "package-lock.json": true,
  "pnpm-lock.yaml": true,
  "yarn.lock": true,
  ".DS_Store": true,
};

async function copyFiltered(src: string, dest: string): Promise<number> {
  let count = 0;
  await mkdir(dest, { recursive: true });
  async function walk(from: string, to: string): Promise<void> {
    const entries = await readdir(from, { withFileTypes: true });
    entries.sort((a, b) => (a.name < b.name ? -1 : 1));
    for (const entry of entries) {
      const s = path.join(from, entry.name);
      const d = path.join(to, entry.name);
      if (entry.isSymbolicLink()) throw new Error(`refusing to bundle symlink ${s}`);
      if (entry.isDirectory()) {
        if (SKIP_DIRS[entry.name]) continue;
        await mkdir(d, { recursive: true });
        await walk(s, d);
      } else if (entry.isFile()) {
        if (SKIP_FILES[entry.name]) continue;
        // npm strips `.gitignore` from published tarballs, so bundle it
        // under a name that survives; create/add restores it on copy.
        const destName = entry.name === ".gitignore" ? "_gitignore" : entry.name;
        await cp(s, path.join(to, destName));
        count += 1;
      }
    }
  }
  await walk(src, dest);
  return count;
}

const templatesDest = path.join(PKG, "templates");
const examplesDest = path.join(PKG, "examples");
await rm(templatesDest, { recursive: true, force: true });
await rm(examplesDest, { recursive: true, force: true });
await rm(path.join(PKG, "dist"), { recursive: true, force: true });

const templateFiles = await copyFiltered(path.join(ROOT, "templates"), templatesDest);
const exampleFiles = await copyFiltered(path.join(ROOT, "examples"), examplesDest);

const result = await Bun.build({
  entrypoints: [path.join(PKG, "src", "cli.ts")],
  outdir: path.join(PKG, "dist"),
  naming: "cli.js",
  target: "node",
  format: "esm",
  banner: "#!/usr/bin/env node",
});
if (!result.success) {
  for (const log of result.logs) console.error(log);
  throw new Error("bun build failed");
}
await chmod(path.join(PKG, "dist", "cli.js"), 0o755);

const bundledExamples = (await readdir(examplesDest, { withFileTypes: true }))
  .filter((e) => e.isDirectory())
  .map((e) => e.name);
console.log(
  `bundled ${templateFiles} template files and ${exampleFiles} example files (${bundledExamples.length} examples)`,
);
console.log(
  `dist/cli.js ${(Bun.file(path.join(PKG, "dist", "cli.js")).size / 1024).toFixed(1)} KB`,
);
