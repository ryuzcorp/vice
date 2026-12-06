# StyleX + Void wiring

How app CSS flows from source to the browser. Written for the VICE template;
the integrator moves this into the docs.

## The pieces

- App layout styles live in `stylex.create()` blocks next to the markup
  (`pages/layout.tsx`, `pages/index.tsx`, `pages/settings.tsx`) and reach
  the DOM via `{...stylex.attrs(styles.x)}` (`class` + optional `style` —
  Ilha accepts both) or by merging into a recipe through its `class` option
  (`button({ variant: "ghost", class: ... })`).
- Component styling is always a coatx recipe (pre-compiled class strings);
  app StyleX never re-declares what a recipe covers.
- Palette comes from `import { colors } from "coatx/tokens.stylex"` —
  the same CSS variables the `theme()` classes set, so tokens follow
  light/dark automatically.

## Build (production)

1. `@stylexjs/unplugin` (`stylex.vite({ useCSSLayers: true, ... })` in
   `vite.config.ts`) transforms every file that imports
   `@stylexjs/stylex`.
2. The plugin appends the collected atoms into the client bundle's CSS
   asset. Because `layout.tsx` imports `ui-sdk-layer.css` →
   `coatx-layer.css` → `app.css`, the single output asset
   (`dist/client/assets/*.css`) keeps exactly that order. Each build
   output (client, SSR) gets its own aggregated CSS; only the client's is
   linked and served.
3. Void links the asset in the document head from the Vite manifest —
   no manual `<link>` anywhere.

Verify: `bun run build`, then confirm the bundle order is `@layer
ui-sdk{…}`, `@layer coatx{…}` (all seven nested priorities), then the
app's own top-level `@layer priority*` blocks with the app atoms inside.

## The cascade (never reorder)

StyleX names layers by group INDEX (`priority${index+1}`) per compilation,
not by absolute priority — so a separately compiled app can never align
its layer names with precompiled coatx (whose stylesheet contains a level-1
token-vars group the app lacks; every app name shifts by one and
same-property competitions lose). Instead of aligning names, nest coatx
under one layer declared before StyleX's top-level layers:

1. `pages/ui-sdk-layer.css` — `@layer ui-sdk, coatx;` first, then
   `@import "./ui-sdk-base.css" layer(ui-sdk)`. Lowest priority. (The
   base rules are vendored from `@ui-sdk/core@0.1.0-beta.24`,
   Apache-2.0 — the pinned `0.1.0-beta.23` does not ship `layer.css` yet.
   Delete the wrapper once the pin moves past `0.1.0-beta.23`.)
2. `pages/coatx-layer.css` — `@import "coatx/styles.css" layer(coatx)`.
   All of coatx becomes `coatx.priority1…7`, preserving its internal
   ordering.
3. `pages/app.css` — plain unlayered document defaults (font, overscroll
   canvas, focus, reduced motion). Unlayered rules win ties against
   layered atoms — keep this file to things that must win.
4. App StyleX atoms — top-level `priority*` layers emitted last, sitting
   above all of coatx.

Every app rule therefore beats every coatx rule on the same element —
the `stylex.props(coatxStyles, appStyles)` semantics, shorthands included.
`void.config.ts` cannot emit the leading declaration (no `style` slot in
the head descriptor), so the first-imported stylesheet carries it:
`@layer` may legally precede `@import`, and the final bundle keeps import
order. Do not compile the app with `useLayers: false`: an unlayered copy
of an atom would outrank coatx's layered longhands on the same element.

## Dev (HMR)

- The plugin serves collected atoms from the `/virtual:stylex.css`
  endpoint (`devMode: "css-only"`); `devPersistToDisk: true` shares the
  collected rules across Void's client + SSR environments.
- Void has no `index.html`, so the plugin cannot inject anything and no
  vite.config plugin can remove the need for client code: the CSS has to
  be placed in the page and refreshed as the endpoint grows, and only app
  code runs in the page. `pages/_stylex-dev.ts` (`setupStylexDev()`,
  called from the client-guarded block in `layout.tsx`) fetches the
  endpoint into an inline `<style>` element — once on startup, once after
  load, and on every `stylex:css-update` HMR event — and stays a no-op in
  production (`import.meta.env.DEV` compiles to `false`).
- Why inline, not a `<link>`: a link caches the first (partial) collection
  and never refreshes on client-side navigation, while the endpoint keeps
  growing as route modules transform.
- Why no timers: every collection change bumps the shared version, the
  dev server polls it every 150ms and emits `stylex:css-update`, so every
  post-startup change pushes an event; the load fetch always runs after
  the initial module graph settles. The two fetches plus the event cover
  every state — timers only added redundant refetches.
- Regular stylesheet imports (`coatx/styles.css` via the layer import,
  `app.css`) hot-reload through Vite's own CSS HMR; both paths work
  together.

## Theming

- `theme("light")` / `theme("dark")` scope the token sets. The scope is
  `<html>` itself: `void.config.ts` bakes the light classes into
  `htmlAttrs` and inlines a dependency-free script that swaps the classes
  (and `color-scheme`) from `localStorage` before the body parses — no
  flash, no framework needed. Class strings are deterministic per coatx
  version; both modes are interpolated into the script at config load.
- `pages/_theme.ts` owns the runtime side: `storedThemeMode()`,
  `resolveThemeMode()`, `applyThemeMode()` (keep its classList logic
  identical to the inline script), and `brandThemeStyle()`, which scopes
  the `brand.json` accent to `primary`/`ring` on the layout root. The hex
  passes through verbatim — `color-mix` derives hover/ring/fill states.
- The settings page restores the stored mode after hydration and follows
  the OS while the mode is `system`.

## Tests

`bun test` runs without the compiler, and the published runtime throws on
raw `stylex.create()`. `test-setup.ts` (wired via `bunfig.toml` preload)
stubs `create` to the identity; the real `attrs()` tolerates the raw
objects. Tests assert markup, never compiled classes.
