# button

> Accessible action button recipes with six variants and seven sizes.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { button } from "coatx/button";`

## Recipes

- `buttonStyles` — Compiled StyleX style map for direct composition
- `button()` — Button recipe returning a class string

## Options (`button`)

- `variant?`: `"default" | "destructive" | "secondary" | "outline" | "ghost" | "link" | undefined` (default `"default"`)
- `size?`: `"default" | "sm" | "lg" | "xs" | "icon" | "iconSm" | "iconLg" | undefined` (default `"default"`)
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `invalid?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import { button } from "coatx/button";

export const SaveButton = () => (
  <button type="button" class={button({ variant: "default", size: "sm" })}>
    Save changes
  </button>
);
```


Also exported: `buttonStyles` — compiled StyleX maps for direct composition.
