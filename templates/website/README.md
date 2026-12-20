# VICE Website

A [VICE](https://github.com/ryuzcorp/vice) website template: prerendered
[Astro](https://astro.build) pages with [Ilha](https://ilha.build) islands,
styled with [coatx](https://ryuzcorp.com/coatx) recipes on
[@ilha/ui-sdk](https://github.com/ilhajs/ilha) headless parts, deployed the
[Void](https://void.cloud) way on cello.

Every site starts as a copy of this template. Agents change code with file
edits — there is no `git push to deploy`. The host builds (`bun install` +
`bun run build`) and deploys the result to cello.

Pick this template for content sites: landing pages, portfolios, blogs,
event pages. Pick the `app` template for anything with accounts, live
state, or dashboards.

## Local development

```sh
bun install
bun run dev        # Astro dev server on http://localhost:4321
bun run fmt        # format with oxfmt
bun run check      # typecheck + lint + format check + tests
bun run build      # prerender to dist/ + dist/wrangler.json (no Worker bundle until a server route exists)
```

## Brand

`brand.json` at the repo root is the one place that names the site. The
build renders it into every head tag, the header and footer, and the
favicon + link-preview card (regenerated from it at config load — never
commit `public/favicon.svg` or `public/og.svg`). Edit it to rebrand; run
`bun run build` so the icons pick it up.

The accent becomes the coatx `primary`/`ring` token via `themeStyle()`
(see `src/layouts/Base.astro`); light/dark comes from coatx `theme(mode)`,
toggled by the `ThemeToggle` island and persisted to `localStorage`.

## Pages

- `src/pages/index.astro` — the `/` page: a branded landing with a neutral
  "nothing here yet" state.
- `src/pages/404.astro` — unknown URLs.
- `src/pages/rss.xml.ts` + `src/pages/sitemap.xml.ts` — the feed and
  sitemap, prerendered (set `SITE_URL` when the site has its own domain).
  The `blog` example fills them with posts.
- `src/islands/` — interactive Ilha components, hydrated with `client:*`.
  `ThemeToggle` flips the coatx theme; `MobileNav` is the phone-size menu.
- `src/layouts/Base.astro` — wraps every page: brand head tags (charset
  and viewport first), header with the brand mark, footer.
- `src/styles/global.css` — `@layer ui-sdk, coatx` first, then the
  `@ui-sdk/core/layer.css` base (self-layered, so imported plainly; never
  `web.css`, which bundles the default look coatx replaces) +
  `coatx/styles.css` plus a minimal reset. All layout
  styling is StyleX in `src/styles/layout.stylex.ts`, compiled by
  `@stylexjs/unplugin` (`useCSSLayers: true`; see https://ryuzcorp.com/vice/stack/styling).

## Styling rules

coatx recipes first, StyleX for layout, never Tailwind:

- One coatx recipe class per element: `class={button({ variant: "outline" })}`,
  `class={card()}`, `class={badge()}`, `class={separator()}`,
  typography (`h1()`, `lead()`, `muted()`), `navigation-menu*` for the
  desktop nav, `menu*` on `@ilha/ui-sdk` parts for the mobile menu.
- App-specific layout goes in `src/styles/*.stylex.ts` via `stylex.create`
  (see `layout.stylex.ts`); `.astro` files use the exported plain class
  strings, never `stylex.props` directly.
- Brand tokens arrive as `themeStyle()` overrides on the themed root;
  `theme("light")` / `theme("dark")` scope the mode. Never hardcode a
  second palette.

## Content

Posts live in `src/content/posts/` as Markdown with `title`, `description`
and `date` frontmatter; `draft: true` keeps a post out of the build. The
schema is `src/content.config.ts`. The folder starts empty — the `blog`
example adds the first posts.

## Database

The shell is a static asset-only site: `void.config.ts` declares no Worker
bindings. The first server route that needs data adds the D1 binding there
(`d1_databases: [{ binding: "DB", database_name: "site-db",
migrations_dir: "db/migrations" }]` inside `cloudflare:` — see the
`newsletter` example) and its migration under `db/migrations/`. Read the
binding in a server route with `env.DB` from `cloudflare:workers`. Never
edit an applied migration — add a new one with `void db generate`.

Secrets: set them as env vars on the site (the host passes them to the
build and the fleet), never in `void.config.ts`.

## Stack

| Piece              | Version       |
| ------------------ | ------------- |
| astro              | ^7.5.2        |
| ilha               | ^0.17.4       |
| @ilha/astro        | ^0.4.6        |
| @ilha/ui-sdk       | 0.1.0-beta.3  |
| @ui-sdk/core       | 0.1.0-beta.25 |
| @stylexjs/stylex   | ^0.19.2       |
| @stylexjs/unplugin | ^0.19.2       |
| void               | ^1.18.1       |
| coatx              | ^0.1.0-beta.4 |
| effect             | ^4.2.1        |
| typescript         | ^7.1.2        |

## License

[MIT-0](./LICENSE): copy it into your site, no attribution needed.
