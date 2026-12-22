# coatx

Framework-neutral **shadcn/ui** styling ported to [StyleX](https://stylexjs.com/) — inspired by [Basecoat](https://github.com/hunvreus/basecoat) and shadcn/ui's Tailwind v4 `oklch` design tokens.

- **Zero-compiler recipes** — import `coatx/styles.css`, pass the class string to any element. No Babel plugin, no PostCSS setup.
- **Framework-neutral** — zero dependency on Ilha, React, Solid, or `@ilha/ui-sdk`. Recipes return class strings: `className={…}` in React, `class={…}` (or `:class`, `[class]`) everywhere else. No adapters.
- **Headless-ready** — stateful styles match native pseudo-classes and `data-*` / ARIA attributes from the matching `@ui-sdk/*` headless package (or `@ilha/ui-sdk` for Ilha) and native HTML.
- **No global CSS reset** — scoped semantic `oklch` tokens and atomic classes only, so `coatx` coexists with existing stylesheets (e.g. daisyUI).

## Install

```sh
bun add coatx
```

## Usage (any framework)

Import the pre-compiled stylesheet once, apply a scoped theme, and pass recipe class strings:

```tsx
import "coatx/styles.css";
import { button } from "coatx/button";
import { theme } from "coatx/themes.stylex";

export function Actions() {
  return (
    <div class={theme("dark")}>
      <button type="button" class={button({ variant: "default" })}>
        Save
      </button>
      <button type="button" class={button({ variant: "outline" })}>
        Cancel
      </button>
    </div>
  );
```

`coatx/styles.css` is fully layered (StyleX's standard `@layer priority1` … `priority7`), so any unlayered app CSS such as `.my-btn{padding-inline:2rem}` overrides it with no `!important`.

With Tailwind v4, import coatx into a named layer and pin the order once, so coatx sits above Tailwind's preflight (`base`) and below `utilities`:

```css
@layer theme, base, coatx, components, utilities;
@import "tailwindcss";
@import "coatx/styles.css" layer(coatx);
```

Without the `@layer` line, whichever stylesheet loads first declares its layers first: coatx-first lets Tailwind's preflight reset button padding and backgrounds, Tailwind-first puts coatx above your utilities. Apps that compile their own StyleX keep `layer(coatx)` too: StyleX numbers its `priority*` layers per compile, so the app's and coatx's never line up — see the [StyleX guide](https://ryuzcorp.com/coatx/stylex).

This works as-is in plain HTML, Ilha, Preact, Solid, Vue, Svelte, Astro, Lit, and SSR strings — see [Other frameworks](https://ryuzcorp.com/coatx/installation) and [Plain HTML](https://ryuzcorp.com/coatx/installation/html). Native elements like `<input type="checkbox">`, `<details>`, and `<dialog>` pick up checked/open/disabled/validity styling automatically.

## React

Recipes return class strings — pass them as `className`:

```tsx
import "coatx/styles.css";
import { button } from "coatx/button";

export function SaveButton() {
  return (
    <button type="button" className={button({ variant: "default" })}>
      Save changes
    </button>
  );
}
```

Pairs with `@ui-sdk/react` parts directly — pass a static recipe class to each part and `data-*` state does the rest; state functions (`className={(state) => …}`) and JS boolean props cover the rest — see [React](https://ryuzcorp.com/coatx/installation/react).

## Preact

Preact accepts `class` natively, so recipe strings need no adapter:

```tsx
import "coatx/styles.css";
import { button } from "coatx/button";

export const SaveButton = () => (
  <button type="button" class={button({ variant: "outline" })}>
    Save changes
  </button>
);
```

## Solid

```tsx
import "coatx/styles.css";
import { button } from "coatx/button";

export const SaveButton = () => (
  <button type="button" class={button({ variant: "outline" })}>
    Save changes
  </button>
);
```

Stateful recipes take plain JS booleans, which compose with Solid signals: `toggle({ pressed: on() })`.

## Vue

```vue
<script setup lang="ts">
import "coatx/styles.css";
import { button } from "coatx/button";
</script>

<template>
  <button type="button" v-bind="button({ variant: 'outline' })">
    Save changes
  </button>
</template>
```

## Svelte

```svelte
<script lang="ts">
  import "coatx/styles.css";
  import { button } from "coatx/button";
</script>

<button type="button" class={button({ variant: "outline" })}>Save changes</button>
```

## Astro

Astro templates accept `class` directly:

```astro
---
import "coatx/styles.css";
import { button } from "coatx/button";
---

<button type="button" class={button({ variant: "outline" })}>Save changes</button>
```

## Ilha (+ @ilha/ui-sdk)

`coatx` has zero runtime coupling to `@ilha/ui-sdk`, yet every recipe maps onto its state callbacks (`state.checked`, `state.selected`, `state.highlighted`, `state.pressed`, `state.open`):

```bash
bun add coatx ilha @ilha/ui-sdk @ui-sdk/core@0.1.0-beta.24 effect
```

```tsx
import "coatx/styles.css";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@ilha/ui-sdk/segmented-control";
import {
  segmentedControl,
  segmentedControlItem,
} from "coatx/segmented-control";
import { theme } from "coatx/themes.stylex";

export const Appearance = () => (
  <div class={theme("dark")}>
    <SegmentedControl
      aria-label="Appearance"
      defaultValue="system"
      class={segmentedControl()}
    >
      <SegmentedControlItem
        value="system"
        class={(state) => segmentedControlItem({ checked: state.checked })}
      >
        System
      </SegmentedControlItem>
    </SegmentedControl>
  </div>
);
```

Hydrate islands in Astro with `@ilha/astro` — see [Ilha UI SDK & Astro](https://ryuzcorp.com/coatx/installation/ilha).

## Theming

`theme(mode)` scopes light/dark tokens to any container; `themeVars()` (object `style`) / `themeStyle()` (string `style`) apply grouped overrides:

```tsx
import { theme, themeVars } from "coatx/themes.stylex";

export function BrandPanel() {
  return (
    <section
      className={theme("dark")}
      style={themeVars({
        colors: {
          primary: "oklch(0.62 0.21 255)",
          ring: "oklch(0.62 0.21 255)",
        },
        radii: { lg: "0.75rem" },
        radius: "0.625rem",
        fonts: { sans: "Inter, sans-serif" },
        shadows: { md: "0 4px 12px rgb(0 0 0 / 0.15)" },
        motion: { easeOut: "cubic-bezier(0.22, 1, 0.36, 1)" },
      })}
    >
      {/* Every coatx recipe inside inherits this scoped theme */}
    </section>
  );
}
```

`radius` mirrors shadcn's `--radius` (explicit `radii` entries win). See [Theming](https://ryuzcorp.com/coatx/theming).

## StyleX compiler users

Apps that already compile StyleX import tokens from `coatx/tokens.stylex` — the `.stylex` extension is required, because the Babel plugin only resolves token files ending in `.stylex`:

```ts
import * as stylex from "@stylexjs/stylex";
import { buttonStyles } from "coatx/button";
import { colors } from "coatx/tokens.stylex";

export const brandTheme = stylex.createTheme(colors, {
  primary: "oklch(0.62 0.21 255)",
  ring: "oklch(0.62 0.21 255)",
});

const custom = stylex.create({
  square: { borderRadius: 0 },
});

export const squarePrimaryButton = () =>
  stylex.attrs(buttonStyles.base, buttonStyles.variantDefault, custom.square);
```

See [StyleX compiler mode](https://ryuzcorp.com/coatx/stylex).

## Lint (optional)

`coatx/oxlint` is an opt-in oxlint plugin for VICE-stack apps — no runtime dependencies, framework-neutral, and safe to enable alongside Tailwind:

```ts
// oxlint.config.ts
import { defineConfig } from "oxlint";

export default defineConfig({
  jsPlugins: ["coatx/oxlint"],
  rules: {
    "oxlint-plugin-coatx/no-utility-classes": "error",
    "oxlint-plugin-coatx/no-hardcoded-color": "error",
    "oxlint-plugin-coatx/no-unstyled-control": "error",
    "oxlint-plugin-coatx/no-other-ui-kit": "error",
  },
});
```

- `no-utility-classes` — Tailwind-style tokens in `class`/`className` and recipe `class:` options, one report per class value. Strong tokens (`px-4`, `bg-red-500`) always report; weak ones (`block`, `text-muted`) only next to a strong token or under a variant prefix. Your own names like `nav-link` or `hero` never match.
- `no-hardcoded-color` — literal colours on colour-bearing properties only (`color`, `background*`, `border*`, `boxShadow`, `fill`, …) in JSX `style` and `stylex.create` values, so `gridArea: "red"` and `fontFamily: "Tan"` stay silent. Each offending colour is named; `var(--token)` and `transparent`/`currentColor` are allowed.
- `no-unstyled-control` — native `button`/`input`/`select`/`textarea` without a `class` (spreads and `type="hidden"` exempt).
- `no-other-ui-kit` — imports of React, Tailwind, Radix/MUI/Chakra, CSS-in-JS and other headless kits.

See [Lint](https://ryuzcorp.com/coatx/lint).

## Component & token catalog

### Foundation

- `coatx/styles.css` — pre-compiled atomic CSS (no global resets)
- `coatx/tokens.stylex` — `colors` (including `chart1`–`chart5`), `radii`, `fonts`, `shadows`, `motion`
- `coatx/themes.stylex` — `lightTheme`, `darkTheme`, `theme(mode, extra?)`, `themeVars(overrides)`, `themeStyle(overrides)`

### Core & forms

- `coatx/button`, `coatx/button-group`, `coatx/input` (incl. `inputGroup`, `inputAddon`), `coatx/input-otp`, `coatx/textarea`, `coatx/label`, `coatx/field`
- `coatx/checkbox`, `coatx/switch`, `coatx/radio`, `coatx/select`, `coatx/native-select`, `coatx/combobox`, `coatx/calendar`, `coatx/slider`, `coatx/toggle` (incl. `toggleGroup`)
- `coatx/segmented-control`, `coatx/tabs`

### Layout, display & feedback

- `coatx/aspect-ratio`, `coatx/card`, `coatx/carousel`, `coatx/chart`, `coatx/badge`, `coatx/separator`
- `coatx/alert`, `coatx/avatar`, `coatx/empty`, `coatx/item`, `coatx/kbd`, `coatx/progress`, `coatx/resizable`, `coatx/scroll-area`, `coatx/skeleton`, `coatx/spinner`, `coatx/table`, `coatx/typography`

### Overlays, menus & navigation

- `coatx/dialog` (covers `AlertDialog`), `coatx/drawer`, `coatx/sheet`, `coatx/popover`, `coatx/tooltip`, `coatx/hover-card`, `coatx/toast` (covers `Sonner`)
- `coatx/menu` (covers `DropdownMenu`, `ContextMenu`, `Menubar`), `coatx/navigation-menu`, `coatx/sidebar`, `coatx/accordion`, `coatx/collapsible`, `coatx/command`, `coatx/pagination`, `coatx/breadcrumb`

## Documentation & Sink

- Live docs: [ryuzcorp.com/coatx](https://ryuzcorp.com/coatx/) (built with [Blume](https://useblume.dev) + `@ilha/astro`)
- Interactive sink: [ryuzcorp.com/coatx/sink](https://ryuzcorp.com/coatx/sink)

`website/` hosts the Blume documentation site (with live `@ilha/astro` component previews) and the Apache-2.0 port of `ui-sdk.dev/sink` under `website/src/sink/` (excluded from npm `files`, see [website/src/sink/LICENSE](./website/src/sink/LICENSE) and [website/src/sink/NOTICE.md](./website/src/sink/NOTICE.md)):

- `bun run docs:dev` — run Blume dev server locally
- `bun run docs:validate` — validate docs links and MDX syntax
- `bun run docs:build` — build `coatx` + static docs & sink into `website/dist`

## Development

- `bun run build` — compile StyleX recipes, `dist/styles.css`, and `.d.ts`
- `bun run test` — build + unit, dual-mode StyleX, type-anchor, and `@ilha/ui-sdk` tests (Vite+ `vp test`)
- `bun run typecheck` — `tsc --noEmit`
- `bun run check` / `bun run fix` — Ultracite (`oxlint` + `oxfmt`)

## License

[MIT](./LICENSE) for the published `coatx` library (`src/` and `dist/`). See [NOTICE.md](./NOTICE.md) for shadcn/ui & Basecoat MIT notices. The unpublished sink demo in `website/src/sink/` carries its own Apache-2.0 [LICENSE](./website/src/sink/LICENSE) and [NOTICE.md](./website/src/sink/NOTICE.md).
