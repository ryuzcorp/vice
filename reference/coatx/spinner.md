# spinner

> Accessible CSS loading spinner recipes honoring prefers-reduced-motion.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { spinner } from "coatx/spinner";`

## Recipes

- `spinnerStyles` — Compiled StyleX style map
- `spinner()` — Rotating spinner ring (`size`: `"sm"`, `"default"`, `"lg"`)

## Options (`spinner`)

- `size?`: `"default" | "sm" | "lg" | undefined` (default `"default"`)

## Example

```tsx
import { button } from "coatx/button";
import { spinner } from "coatx/spinner";

export const LoadingButton = () => (
  <button type="button" disabled class={button({ disabled: true, size: "sm" })}>
    <span role="status" aria-label="Loading" class={spinner({ size: "sm" })} />
    Saving...
  </button>
);
```


Also exported: `spinnerStyles` — compiled StyleX maps for direct composition.
