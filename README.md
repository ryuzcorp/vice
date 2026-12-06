# VICE — Void · Ilha · Cello · Effect

Ryuz's opinionated web stack, and the default for Outer apps (outer.now),
Noite, and our other apps:

- **V**oid — full-stack framework for Workers (`@ilha/void` plugin)
- **I**lha — island UI (`ilha`, `@ilha/astro`, `@ilha/ui-sdk` headless parts)
- **C**ello — self-hosted Workers-compatible runtime serving the built app
- **E**ffect — server logic, typed end to end

Styling is StyleX + coatx (shadcn-style recipes as class strings). Brand
lives in `brand.json` and flows into coatx tokens.

## Layout

| Path | What |
| --- | --- |
| `templates/app` | Interactive app: Ilha + Void, D1, PWA |
| `templates/website` | Content site: Astro + `@ilha/astro` |
| `examples/*` | Composable features (`example.json` + files), applied by `vice add` |
| `packages/create-vice` | The `create-vice`/`vice` CLI (bins, JSON + MCP for agents) |
| `scripts/apply-example.ts` | The shared apply engine, byte-for-byte with Outer's Rust mirror |
| `docs` | Blume docs site (https://vice.ryuz.eu) |

## Use

```sh
bunx create-vice my-shop --template app --examples passkeys,photos
cd my-shop && bun run dev
```

Agents: `vice create-json --json '<payload>'`, `vice add-json`,
`vice schema`, and `vice mcp` (stdio MCP server with `list`, `create`,
`add`, `schema` tools). See `packages/create-vice/README.md`.

## Checks

```sh
bun run build            # bundle templates/examples into the CLI
bun test                 # apply tests + CLI tests (no installs, no network)
bun run check-examples   # full proof: apply each example, install, check, build
```
