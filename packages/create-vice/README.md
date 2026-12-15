# create-vice

Scaffold VICE projects — Void + Ilha + Cello + Effect, styled with StyleX + coatx.

```sh
bunx create-vice my-shop --template app --examples passkeys,photos
```

Without flags it prompts (template, examples, package manager, install,
git). `--yes` takes the defaults: app template, no examples, bun,
install, git init plus an initial commit.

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
