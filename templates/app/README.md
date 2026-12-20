# Vice App

A [VICE](https://ryuzcorp.com/vice/) app: server-rendered [Ilha](https://ilha.build)
pages on [Void](https://void.cloud), built with Vite and served by cello.

Every VICE app starts as a copy of this template. Local shell:

```sh
bun install
bun run dev        # Vite dev server
bun run check      # typecheck + lint + format check + tests
bun run build      # production build: dist/ + dist/wrangler.json
bun run preview    # serve the production build locally
bun run fmt        # format with oxfmt
```

## Brand

`brand.json` at the repo root is the one place that names the app. The
build renders it into the document head, the PWA manifest, the header and
footer, the `primary`/`ring` coatx tokens (see `pages/_theme.ts`), and the
favicon (regenerated from it at config load — never commit
`public/favicon.svg` or icon PNGs). Edit it to rebrand; run
`bun run build` so the icons and manifest pick it up.

## Pages

- `pages/index.tsx` — the `/` page: a branded landing with a neutral "nothing here yet" state.
- `pages/index.server.ts` — the head tags for `/`. Pages with data add a loader + action here.
- `pages/_nav.ts` — the nav in one place: Home and Settings. A new page is one route file plus one line here.
- `pages/settings.tsx` — theme switch, install button, and the brand values
  from `brand.json`.
- `middleware/01.not-found.ts` — the 404 page for unknown URLs (a
  middleware rewrite, so dev component sources keep serving).
- `pages/layout.tsx` — wraps every page: brand header, desktop nav, phone
  bottom tab bar, tablet footer. Imports the stylesheets in cascade order
  (`ui-sdk-layer.css`, `coatx/styles.css`, `app.css`); layout itself is
  `stylex.create` blocks.
- `pages/_theme.ts` — theme modes, persistence, and the runtime swap of the
  `theme()` classes on `<html>`; `brandThemeStyle()` scopes the brand accent.
- `pages/app.css` — document defaults only (font, overscroll canvas, focus,
  reduced motion). Never add component styles here; never Tailwind.
- `void.config.ts` — the Worker: name, document `head` (rendered from
  `brand.json`, plus the no-flash theme script), bindings.

## Styling

coatx recipes first, StyleX for layout, never Tailwind:

- One recipe class per part: `class={button({ variant: "outline" })}`.
  Component surfaces (`card`, `button`, `segmented-control`, …) always come
  from a coatx recipe — never hand-rolled StyleX for what a recipe covers.
- Headless behavior comes from `@ilha/ui-sdk` parts (`SegmentedControl`,
  `Switch`, …). Static recipe strings keep server HTML and the hydrated DOM
  in sync; `class={(state) => …}` callbacks stay available for state-driven
  variants. See https://ryuzcorp.com/coatx and https://ui-sdk.dev/docs.
- App-specific layout lives in small `stylex.create` blocks next to the
  markup, spread with `{...stylex.attrs(styles.x)}` or merged via the
  recipe's `class` option. Import tokens from `coatx/tokens.stylex` (e.g.
  `colors.background`) instead of hardcoding palette values.
- `theme(mode)` scopes light/dark to `<html>`; `themeStyle()` carries the
  brand accent. Dark mode is the `"dark"` side — there is no media-query
  mode. See `pages/_theme.ts` and https://ryuzcorp.com/vice/stack/styling.
- CSS cascade: `pages/ui-sdk-layer.css` declares `@layer ui-sdk, coatx;`
  and loads the `@ui-sdk/core/layer.css` base (self-layered, so imported
  plainly); `pages/coatx-layer.css` nests all of coatx in
  `layer(coatx)`; the app's own StyleX layers come after and always win.
  Keep that import order in `layout.tsx`.

## Effect

`effect` is the async story: use it in server modules (loaders, actions,
migrations-time scripts) for typed errors, retries, and resource handling —
never for client interactivity (Ilha atoms own that). Keep `Effect` at the
server boundary: run it and return plain data the page can render.

## Bindings

`void.config.ts` declares the Worker in its `cloudflare` section. The
template ships one D1 database with no tables yet — the first feature adds
its migration. Run `bun run build` after editing bindings (they are read
from the built config):

```ts
d1_databases: [{ binding: "DB", database_name: "app-db" }];
```

The platform provisions the database per app on first deploy. The deploy
applies the committed `db/migrations/` files before the new code goes
live — never edit an applied migration, add a new one. Read the binding in
a server module with `env` from `cloudflare:workers`.

Secrets: set them as env vars on the app (the deploy passes them to the
build and the fleet), never in `void.config.ts`.

## Stack

| Piece             | Version           |
| ----------------- | ----------------- |
| ilha / @ilha/void | ^0.17.4 / ^0.1.10 |
| void              | ^1.18.1           |
| coatx             | ^0.1.0-beta.4     |
| @ilha/ui-sdk      | 0.1.0-beta.3      |
| @ui-sdk/core      | 0.1.0-beta.25     |
| @stylexjs         | ^0.19.2           |
| effect            | ^4.2.1            |
| vite              | ^8                |
| vite-plugin-pwa   | ^2                |
| typescript        | ^7.1.2            |

## License

[MIT-0](./LICENSE): copy it into your app, no attribution needed.
