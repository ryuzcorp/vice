# separator

> Hairline horizontal or vertical divider.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { separator } from "coatx/separator";`

## Recipes

- `separatorStyles` — Compiled StyleX style map
- `separator()` — Divider line recipe

## Options (`separator`)

- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`)

## Example

```tsx
import { separator } from "coatx/separator";

export const Divider = () => <div role="separator" class={separator()} />;
```


Also exported: `separatorStyles` — compiled StyleX maps for direct composition.
