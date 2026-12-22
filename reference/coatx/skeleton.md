# skeleton

> Pulsing loading placeholder powered by StyleX keyframes.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { skeleton } from "coatx/skeleton";`

## Recipes

- `skeletonStyles` — Compiled StyleX style map
- `skeleton()` — Pulsing skeleton block

## Example

```tsx
import { skeleton } from "coatx/skeleton";

export const LoadingLine = () => <div class={skeleton()} style="height:16px;width:220px" />;
```


Also exported: `skeletonStyles` — compiled StyleX maps for direct composition.
