# field

> Vertical form field stack with label, helper description, and validation error slots.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { field, fieldLabel, fieldDescription, fieldError } from "coatx/field";`

## Recipes

- `fieldStyles` — Compiled StyleX style map
- `field()` — Field stack container
- `fieldLabel()` — Field label slot
- `fieldDescription()` — Muted helper copy slot
- `fieldError()` — Destructive validation message slot

## Options (`fieldLabel`)

- `disabled?`: `boolean | undefined` — Set automatically from data-* on ui-sdk parts.
- `invalid?`: `boolean | undefined` — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import { field, fieldDescription, fieldError, fieldLabel } from "coatx/field";
import { input } from "coatx/input";

export const EmailField = ({ error }: { error?: string }) => (
  <div class={field()}>
    <label for="email" class={fieldLabel()}>
      Email
    </label>
    <input id="email" type="email" class={input({ invalid: Boolean(error) })} />
    {error ? (
      <p class={fieldError()}>{error}</p>
    ) : (
      <p class={fieldDescription()}>We never share your email.</p>
    )}
  </div>
);
```


Also exported: `fieldStyles` — compiled StyleX maps for direct composition.
