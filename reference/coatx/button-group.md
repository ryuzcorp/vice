# button-group

> Segmented horizontal or vertical button groups with dividers and text addons.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { buttonGroup, buttonGroupSeparator, buttonGroupText } from "coatx/button-group";`

## Recipes

- `buttonGroupStyles` — Compiled StyleX style map
- `buttonGroup()` — Group container (`orientation`: `"horizontal"`, `"vertical"`)
- `buttonGroupSeparator()` — Hairline divider (`orientation`: `"vertical"`, `"horizontal"`)
- `buttonGroupText()` — Muted inline text addon matching button height

## Options (`buttonGroup`)

- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`)

## Options (`buttonGroupSeparator`)

- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"vertical"`)

## Example

```tsx
import { button } from "coatx/button";
import { buttonGroup, buttonGroupSeparator, buttonGroupText } from "coatx/button-group";

export const ToolbarGroup = () => (
  <div class={buttonGroup()}>
    <span class={buttonGroupText()}>Sort</span>
    <button type="button" class={button({ size: "sm", variant: "outline" })}>
      Newest
    </button>
    <div class={buttonGroupSeparator()} />
    <button type="button" class={button({ size: "sm", variant: "outline" })}>
      Popular
    </button>
  </div>
);
```


Also exported: `buttonGroupStyles` — compiled StyleX maps for direct composition.
