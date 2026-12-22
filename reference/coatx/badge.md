# badge

> Compact pill label in seven variants.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { badge } from "coatx/badge";`

## Recipes

- `badgeStyles` — Compiled StyleX style map
- `badge()` — Badge pill recipe

## Options (`badge`)

- `variant?`: `"default" | "destructive" | "success" | "warning" | "info" | "secondary" | "outline" | undefined` (default `"default"`)

## Example

```tsx
import { badge } from "coatx/badge";

export const StatusBadges = () => (
  <>
    <span class={badge()}>Default</span>
    <span class={badge({ variant: "secondary" })}>Beta</span>
    <span class={badge({ variant: "outline" })}>MIT</span>
    <span class={badge({ variant: "success" })}>Stable</span>
    <span class={badge({ variant: "warning" })}>Beta</span>
    <span class={badge({ variant: "info" })}>New</span>
  </>
);
```


Also exported: `badgeStyles` — compiled StyleX maps for direct composition.
