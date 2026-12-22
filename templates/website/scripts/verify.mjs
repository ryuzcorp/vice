#!/usr/bin/env node
// `verify` — types + lint + tests for the website template, always all three.
//
// Runs every step in order with tool output passed through unchanged, then
// ends with one summary line. Exits non-zero when any step failed, so a
// single run reports a type error, a lint error and a failing test all at
// once. No format check: formatting is `vp fmt` for shell users and never
// fails an agent's hosted check.
//
// Binaries resolve from this project's own `node_modules/.bin`, so the
// script works under bun, npm and pnpm, and outside a TTY.
//
// Usage: `node scripts/verify.mjs` (or `bun run verify` / `npm run verify`).
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BIN = path.join(ROOT, "node_modules", ".bin");
const EXE = process.platform === "win32" ? ".cmd" : "";
const bin = (name) => path.join(BIN, `${name}${EXE}`);

// Each step is a label plus the commands it runs. Every command in a step
// runs even when an earlier one failed; the step passes only when all of
// them exit 0. Types need `astro sync` first: it regenerates `.astro`
// types (and the `.void` artifacts via the integration) in ~1 s, so
// `tsc --noEmit` works on a clean tree without a full `astro build`.
const STEPS = [
  [
    "types",
    [
      [bin("astro"), ["sync"]],
      [bin("tsc"), ["--noEmit"]],
    ],
  ],
  ["lint", [[bin("vp"), ["lint"]]]],
  ["tests", [[bin("vp"), ["test", "run"]]]],
];

const env = { ...process.env, PATH: `${BIN}${path.delimiter}${process.env.PATH ?? ""}` };
const results = [];
for (const [label, commands] of STEPS) {
  let ok = true;
  for (const [cmd, args] of commands) {
    console.log(`$ ${path.basename(cmd)} ${args.join(" ")}`);
    const r = spawnSync(cmd, args, { cwd: ROOT, stdio: "inherit", env });
    if (r.error) {
      console.error(`verify: cannot run ${cmd}: ${r.error.message}`);
      ok = false;
    } else if (r.status !== 0) {
      ok = false;
    }
  }
  results.push([label, ok]);
}

console.log(
  `verify: ${results.map(([label, ok]) => `${label} ${ok ? "passed" : "FAILED"}`).join(", ")}`,
);
process.exitCode = results.every(([, ok]) => ok) ? 0 : 1;
