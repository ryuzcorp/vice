# AGENTS.md — working on VICE itself

This repo is the VICE stack: templates, composable examples, the shared
apply engine, and the `create-vice` scaffolder. Direct pushes to `main` are
the norm; keep commits small and scoped.

## Layout

| Path | What |
| --- | --- |
| `templates/{app,website,game}` | Starter projects (each has its own lockfile; root workspaces cover `packages/*` only) |
| `examples/*` | Composable features (`example.json` + files), applied by `vice add` |
| `scripts/apply-example.ts` | The canonical apply engine (TypeScript) |
| `scripts/apply-fixtures/` | Golden fixtures, shared verbatim with Outer (see below) |
| `packages/create-vice` | The `create-vice`/`vice` CLI (bins, JSON + MCP for agents) |
| `packages/coatx` | The coatx recipe library the templates style with |
| `reference/` | Generated coatx and `@ilha/ui-sdk` API pages for agents; Outer serves them as `docs` topics. Never edit by hand |

## Commands

```sh
bun run build            # bundle templates + examples into the CLI
bun run test             # apply-engine tests + CLI tests (no installs, no network)
bun run check-examples   # full proof: apply each example, install, check, build
bun run reference        # regenerate reference/ after a coatx or ui-sdk bump in templates/app
```

Bare `bun test` also picks up the template suites and fails — use the
scoped commands above. Template work: `cd templates/<name> && bun install
&& bun run check && bun run build`. CLI work: `cd packages/create-vice &&
bun run check`.

Template `verify` (`node scripts/verify.mjs`) runs types, lint and tests —
all three, always, ending in one summary line. `check` is a format check
plus `verify` (game: `verify` only, it has no formatter). `typecheck` never
builds: app types are `void prepare` + `tsc --noEmit`, website types are
`astro sync` + `tsc --noEmit`.

## Apply engine lockstep with Outer

The TypeScript engine (`scripts/apply-example.ts`) is canonical. Outer
carries a Rust mirror that must produce byte-identical results on the same
inputs — including malformed-version edge cases, so mirror it, don't
redesign it. Fixtures are shared verbatim: `diff -r
scripts/apply-fixtures <outer>/crates/outer/tests/fixtures/apply` must be
empty. The legacy guard refuses any tree whose `package.json` lacks `ilha`,
`@ilha/ui-sdk` or `coatx`; the refusal text is pinned in
`scripts/apply-fixtures/legacy-app/expected-error.txt` and both engines must
stay byte-identical there too.

## Examples

Examples ship files only and never touch `package.json` — the apply engines
merge nothing, and deploys install with a frozen lockfile, so the app keeps
whatever library versions it was created with. Undeclared examples must
stick to APIs present in the oldest pinned template. An example needing a
newer API declares `"packages": { "<pkg>": ">=X" }` in `example.json`: before
writing anything, the engine checks it against the app's resolved `bun.lock`
version (falling back to the `package.json` range lower bound without a
lockfile) and refuses with the package, the required and found versions,
and the upgrade path. `example.json` never carries `dependencies`;
`requires` resolve depth-first; validate-all-then-write, so a refusal leaves
the tree untouched. Every example needs `README.md` and stays within file
count/size limits (see `scripts/check-examples.ts`).

## Styling invariants

coatx recipes (class strings) go on `@ilha/ui-sdk` parts, with StyleX for
layout only. Never Tailwind/daisyUI, and no state callbacks — static recipes
follow the `data-*` attributes. Cascade: declare `@layer ui-sdk, coatx;`
first, then a plain `@import "@ui-sdk/core/layer.css"` (it wraps itself in
`@layer ui-sdk`, so don't use `layer()`), then `@import
"coatx/styles.css" layer(coatx)`. App StyleX comes last; layers are numbered
per compile, so the app and coatx must never share layer names.
`@stylexjs/unplugin` takes `useCSSLayers: true`.

## Docs and releases

Docs live only in the docs-site repo (`docs/`, Blume): builder metadata
(`examples/*.json`) is a copy — recopy it when examples change — plus a
changelog and the `Builder` island. Template links point at
`https://ryuzcorp.com/vice/...`, including the `vice.json` schema URL. Never
re-add a `docs/` dir or a Pages workflow here: a project site would shadow
the org `/vice/` path.

Release order: publish coatx → bump the template locks → publish
`create-vice` (version bump, changelog entry, tarball smoke test, registry
publish, GitHub release) → roll the new pin into Outer (`TEMPLATES_SHA`,
fixtures identical, local end-to-end including the skew case, review, merge
and release, template sync, prod smoke).
