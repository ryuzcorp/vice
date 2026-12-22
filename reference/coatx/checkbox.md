# checkbox

> Checkbox control, checkmark indicator, and horizontal/vertical group recipes.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { checkbox, checkboxIndicator, checkboxGroup } from "coatx/checkbox";`

## Recipes

- `checkboxStyles` — Compiled StyleX style map
- `checkbox()` — Checkbox button recipe
- `checkboxIndicator()` — Checkmark / dash indicator slot
- `checkboxGroup()` — Group wrapper (vertical or horizontal)

## Options (`checkbox`)

- `checked?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `indeterminate?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `invalid?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Options (`checkboxIndicator`)

- `checked?`: `boolean | undefined` (default `true`) — Set automatically from data-* on ui-sdk parts.

## Options (`checkboxGroup`)

- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"vertical"`)

## Example

```tsx
import { Checkbox, CheckboxIndicator } from "@ilha/ui-sdk/checkbox";
import { checkbox, checkboxIndicator } from "coatx/checkbox";

export const TermsCheckbox = () => (
  <Checkbox
    aria-label="Accept terms"
    class={checkbox()}
  >
    <CheckboxIndicator keepMounted class={checkboxIndicator()}>
      ✓
    </CheckboxIndicator>
  </Checkbox>
)
```


Also exported: `checkboxStyles` — compiled StyleX maps for direct composition.
