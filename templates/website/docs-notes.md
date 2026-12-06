# Astro + StyleX wiring

`@stylexjs/unplugin` compiles app styles; `astro.config.mjs` registers its
vite export with `useLayers: true`:

```ts
import { vite as stylexVite } from "@stylexjs/unplugin";

export default defineConfig({
  // ...
  vite: {
    plugins: [
      voidPlugin(),
      stylexVite({ dev: process.env.NODE_ENV !== "production", useLayers: true }),
    ],
  },
});
```

## Why `useLayers: true`, and why coatx sits in its own layer

coatx's `dist/styles.css` is plain StyleX `useLayers: true` output: every
rule sits in the standard `@layer priority1..priority7`. Compiling the app
the same way keeps StyleX's shorthand/longhand ordering inside app CSS.
But the two compiles can NOT share those layer names: StyleX numbers
layers by index of the priority groups _present in each compile_, so an
app missing a lower group shifts every name (the app template hit a real
bug from exactly this skew).

So `global.css` declares `@layer ui-sdk, coatx;` first and imports coatx
nested: `@import "coatx/styles.css" layer(coatx);`. The app's StyleX
output keeps its own top-level layers and loads after coatx, so app rules
always beat coatx — the same semantics as
`stylex.props(coatxStyles, appStyles)`, where the later entry wins. Never
rely on matching `priorityN` names across the two stylesheets.

## What the plugin transforms

The unplugin is a Vite plugin: it transforms every imported `.ts` / `.tsx`
module — including `@ilha/astro` islands. It does **not** transform
`.astro` frontmatter. So:

- Layout/page-chrome styles live in `src/styles/*.stylex.ts` as plain
  `stylex.create` modules. Keep them static and side-effect free so the
  plugin sees analyzable calls.
- `.astro` files never call `stylex.props`/`stylex.attrs` — the call site
  would run uncompiled. `src/styles/layout.stylex.ts` resolves once into
  the exported `classes` record (inside the compiled module) and pages use
  those plain strings: `class={classes.hero}`.
- Islands (`.tsx`) are transformed like any other module, so they may call
  `stylex.props` directly (see `MobileNav.tsx`) and may import coatx
  recipes freely.
- Dynamic values (the brand accent) never go through `stylex.create`:
  `Base.astro` passes them as `themeStyle()` token overrides in a `style`
  attribute on the themed root.

## CSS order

`src/styles/global.css` pins it (its first line must stay first — cascade
layers order by first declaration):

```css
@layer ui-sdk, coatx;
@import "coatx/styles.css" layer(coatx);

@layer ui-sdk {
  [data-slot][hidden]:not([hidden="until-found"]) {
    display: none;
  }

  [data-slot] {
    box-sizing: border-box;
  }
}
```

The `@layer ui-sdk` block is `@ui-sdk/core`'s functional core
(`@ui-sdk/core` 0.1.0-beta.23 has no `layer.css` export — its `web.css`
bundles the default look coatx replaces — so the core lives in `global.css`
itself. Switch to `@import "@ui-sdk/core/layer.css" layer(ui-sdk)` when the
pin moves to beta.24+.) Never import `@ui-sdk/core/web.css` at this pin.

## Prerendering

Both `astro build` (static prerender) and `@ilha/astro` islands get styled:
the prerendered HTML carries the compiled class names, and the client
bundle reuses the same stylesheet — no flash, no mismatch. Recipe classes
are static strings: `@ilha/ui-sdk` sets `data-*` state attributes (e.g.
`data-highlighted`) and coatx styles those attributes, so no
`class={(state) => …}` callbacks are needed — SSR and hydration stay in
sync with zero extra work.
