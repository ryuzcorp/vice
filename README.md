# VICE — Void · Ilha · Cello · Effect

Ryuz's opinionated web stack, and the default for Outer apps (outer.now),
Noite, and our other apps:

- **V**oid — full-stack framework for Workers (`@ilha/void` plugin)
- **I**lha — island UI (`ilha`, `@ilha/astro`, `@ilha/ui-sdk` headless parts)
- **C**ello — self-hosted Workers-compatible runtime serving the built app
- **E**ffect — server logic, typed end to end

Toolchain is **Vite+** (`vp` — Vite 8, Rolldown, Vitest, Oxlint, Oxfmt, and `vp staged` pre-commit hooks in one `vite.config.ts`). Styling is StyleX + coatx (shadcn-style recipes as class strings). Brand
lives in `brand.json` and flows into coatx tokens.

## Layout

| Path | What |
| --- | --- |
| `templates/app` | Interactive app: Ilha + Void, D1, PWA |
| `templates/website` | Content site: Astro + `@ilha/astro` |
| `templates/game` | Static canvas game: Vite + Canvas 2D, Ritmo 60 Hz simulation, keyboard + touch |
| `examples/*` | Composable features (`example.json` + files), applied by `vice add` |
| `packages/create-vice` | The `create-vice`/`vice` CLI (bins, JSON + MCP for agents) |
| `scripts/apply-example.ts` | The shared apply engine, byte-for-byte with Outer's Rust mirror |

Examples target the `app` and `website` templates; the `game` template
ships none. Examples ship files only and land on apps created at older pins, whose
lockfiles keep the coatx/ui-sdk they were created with (`vice add` and
Outer's `add_example` never touch `package.json`). Only use coatx and
`@ilha/ui-sdk` APIs that already existed in the oldest pinned template
(today: coatx `0.1.0-beta.2`, `@ilha/ui-sdk` `0.1.0-beta.1`) — or, when an
example needs a newer API, declare it in `example.json` (`"packages":
{ "coatx": ">=0.1.0-beta.3" }`): the apply engine refuses older trees
before writing anything, naming the package, the required and found
versions, and how to upgrade.

## Use

```sh
bun create vice my-shop --template app --examples passkeys,photos
# or with npm (note the extra -- before flags):
npm create vice my-shop -- --template app --examples passkeys,photos
cd my-shop && bun run dev
```

`create-vice` detects the package manager that invoked it (`npm`, `pnpm`,
or `bun`) from `npm_config_user_agent` / `npm_execpath`. `--pm` overrides
detection; if detection fails, interactive runs prompt and
non-interactive runs fall back to Bun.

Agents: `vice create-json --json '<payload>'`, `vice add-json`,
`vice schema`, and `vice mcp` (stdio MCP server with `list`, `create`,
`add`, `schema` tools). See `packages/create-vice/README.md`.

## Checks

```sh
bun run build            # bundle templates/examples into the CLI
bun run test             # apply tests + CLI tests (no installs, no network)
bun run check-examples   # full proof: apply each example, install, check, build
```
