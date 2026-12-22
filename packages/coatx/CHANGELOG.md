# Changelog

## Unreleased

- New opt-in `coatx/oxlint` export: a zero-dependency oxlint plugin (`oxlint-plugin-coatx`) with four rules — `no-utility-classes` (Tailwind-style tokens in `class`/`className` and recipe `class:` options, one report per class value; strong tokens always report, weak ones like `block` or `text-muted` only next to a strong token or under a variant prefix), `no-hardcoded-color` (literal colours, but only on colour-bearing properties, each colour reported on its own), `no-unstyled-control` (native button/input/select/textarea without a `class`), and `no-other-ui-kit` (React, Tailwind, Radix/MUI/Chakra, CSS-in-JS and other headless kits). Every diagnostic ends with a concrete `Fix:` and a link to the new [Lint](https://ryuzcorp.com/coatx/lint) docs page.

## 0.1.0-beta.4 (2026-12-18)

- New `commandDialogContent()` and `commandDialogRoot()` recipes in `coatx/command` for top-anchored, borderless Cmd-K palettes without vertical jump or double borders.
- Fixed `commandEmpty()` blank padding void when results exist, `commandInput()` `box-sizing: border-box` overflow, `commandItem()` dual hover/keyboard highlight & weight jitter, and `commandList()` scroll padding.
- Fixed `dialogContent()` mobile `max-width` clamping (`min(Nrem, calc(100vw - 2rem))`), separated backdrop/content z-index (`50`/`51`), and added `prefers-reduced-motion` guard on backdrop animation.
- Restored `:focus-visible` ring on `tabsTab({ variant: "line" })`, added explicit border/radius on `segmentedControlItem()`, and fixed invalid `border-color` declarations on 7 form controls (`input`, `native-select`, `textarea`, `select`, `combobox`, `checkbox`, `radio`).

## 0.1.0-beta.3 (2026-12-07)

- `collapsible()` now works on a native `<details>` element with no state wiring: the root carries a file-scoped marker so the panel hides while the details stay closed and shows on `[open]`, and a new `collapsibleChevron()` slot rotates 180° with the ancestor state. Panels also hide behind `data-closed` / `data-state=closed` (ui-sdk `keepMounted`), and the trigger suppresses the native summary marker.
- New `success`, `warning`, and `info` variants for `badge()` and `alert()`, backed by six new `colors` tokens (`success`, `successForeground`, `warning`, `warningForeground`, `info`, `infoForeground`) in light and dark themes. `alertTitle()` inherits the variant color; `alertDescription()` stays muted.
- Docs: compiler-mode apps keep `@layer coatx` plus `@import "coatx/styles.css" layer(coatx)` so app layers sit above all of coatx (the layering fix already on main).

## 0.1.0-beta.2 (2026-12-06)

Recipes return class strings, so every framework uses its own class attribute with no adapter: `className={button()}` in React, `class={button()}` in Solid, Preact, Svelte, Astro and Ilha, `:class="button()"` in Vue, `[class]="button()"` in Angular.

- **Breaking:** every recipe and `theme(mode)` returns a `string` instead of `{ class, style }`. Migrate `{...button()}` → the framework's class attribute and `button().class` → `button()`. The `style` option is gone; set `style` on the element. `class` still appends: `button({ class: "w-full" })`.
- **Breaking:** removed `coatx/react` (`reactProps`), the `CoatxAttrs` type and the optional `@types/react` peer.
- **Breaking:** token overrides moved out of `theme()`: `themeVars(overrides)` returns a custom-property object for `style` props that take objects (React, Preact, Solid, Vue), `themeStyle(overrides)` a string for the rest. They replace `tokenOverrideVars` / `tokenOverrides`.
- **Breaking:** `toAttrs(styles, extra)` is now `cx(styles, extra)` and returns a class string.
- Static recipes now style every state that ui-sdk (`@ui-sdk/react`, `vue`, `svelte`, `solid`, `angular`, `web`) and `@ilha/ui-sdk` put on their parts, child parts included: a `switchThumb()` slides on `data-checked`, calendar days follow `data-today`, `data-range-start|middle|end` and `data-outside`, resizable handles follow `data-dragging`, the front toast follows `data-front`, and disabled parts block pointer events under `data-disabled`. Every JS state prop now has an attribute equivalent.
- Docs pair each framework with its ui-sdk package (React, Vue, Svelte, Solid, Angular, Web Components, Astro, Preact, Ilha).

## 0.1.0-beta.1 (2026-12-05)

First public beta. Framework-neutral shadcn/ui styling on StyleX: pre-compiled atomic CSS, zero-compiler recipes, and composable StyleX tokens.

- Recipes return `{ class, style }` and nothing else — no `className` keys, no style objects in output. Passing `class` appends your classes; passing `style` (string or object) appends inline styles.
- New `coatx/react` adapter: `reactProps(attrs)` converts recipe output to `className` + a React style object. Everything else (HTML, Preact, Solid, Vue, Svelte, Astro, Ilha) consumes recipe output directly.
- Theming in override groups: `theme("dark", { colors: { primary } })`, plus `radii`, `radius` (single value derives the whole scale), `fonts`, `shadows`, and `motion`. Token overrides compose with the same shape.
- Stateful styles now also respond to the platform: native pseudo-classes (`:checked`, `:disabled`, …) and headless-library attributes (`data-state`, `aria-pressed`, …) in addition to the boolean props.
- Right-to-left support: spacing, position, and motion use logical properties, so `dir="rtl"` layouts mirror correctly.
- `dist/styles.css` is built with StyleX `useLayers: true` (standard `priority1`…`priority7` layers) instead of `:not(#\#)` specificity bumps, so unlayered app CSS overrides coatx without `!important` and StyleX apps compiled with `useLayers: true` share the same layers. With Tailwind v4, use `@layer theme, base, coatx, components, utilities;` plus `@import "coatx/styles.css" layer(coatx);`.
- Exports: added `coatx/react`, `coatx/tokens.stylex.js`, and `coatx/themes.stylex.js`; removed `coatx/config`, `coatx/tokens`, and `coatx/themes`. `@types/react` is an optional peer dependency.
