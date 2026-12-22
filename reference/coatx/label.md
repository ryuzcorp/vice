# label

> Form control label with disabled and invalid state styling.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { label } from "coatx/label";`

## Recipes

- `labelStyles` — Compiled StyleX style map
- `label()` — Label recipe

## Options (`label`)

- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `invalid?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import { label } from "coatx/label";
import { input } from "coatx/input";

export const NameField = () => (
  <>
    <label for="name" class={label()}>
      Name
    </label>
    <input id="name" class={input()} />
  </>
);
```


Also exported: `labelStyles` — compiled StyleX maps for direct composition.
