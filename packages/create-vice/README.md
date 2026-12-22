# create-vice

Scaffold VICE projects — Void + Ilha + Cello + Effect. Stack: Ilha for
components and state, @ilha/ui-sdk for interactive widgets, coatx recipes
for surfaces and controls, StyleX for layout only.

```sh
bun create vice my-shop --template app --examples passkeys,photos
# or
npm create vice my-shop -- --template app --examples passkeys,photos
```

The package manager is detected from the invoking CLI (`npm`, `pnpm`, or
`bun` via `npm_config_user_agent` or `npm_execpath`); pass `--pm` to
override it. Without flags it prompts (template, examples, package
manager, install, git). `--yes` takes the defaults: app template, no
examples, detected package manager (bun if unknown), install, git init
plus an initial commit. If the package manager cannot be detected,
interactive runs ask; non-interactive runs fall back to bun. npm needs
the extra `--` before CLI flags.

Templates: `app` (Void + Ilha + Effect + D1 + PWA), `website` (Astro +
`@ilha/astro`), and `game` (static Vite + Canvas 2D game on a headless
60 Hz Ritmo simulation, no Worker). Examples apply to the `app` and
`website` templates; `game` ships none.

## Commands

- `create-vice [dir]` — scaffold; copies the template, sets the package
  and brand names from the directory, applies examples (`requires`
  resolve depth-first, validate-all-then-write), installs, inits git.
  Writes a `vice.json` recording template, examples, and CLI version.
- `vice add <example...> [--dir .]` — apply examples to an existing
  project (template from `vice.json`, else `astro.config.mjs`, else
  `pages/_nav.ts`). Examples target the `app` and `website` templates;
  `game` ships none.
- `vice list [--json]` — templates and examples.
- `vice create-json --json '<payload>'` / `vice add-json --json '<payload>'`
  — non-interactive JSON in/JSON out for agents.
- `vice schema [--name create|add|all]` — JSON Schemas for those payloads.
- `vice mcp` — stdio MCP server with `list`, `create`, `add`, `schema` tools.

Templates and examples are bundled at build time (`bun run build`
copies `../../templates` and `../../examples`, minus node_modules,
dist, and lockfiles) so a CLI version pins a stack version. Template and
example `.gitignore` files travel as `_gitignore` (npm strips dot-gitignore
files from tarballs) and are restored on create/add. The apply
engine is shared with `scripts/apply-example.ts` — bundled, never forked.
