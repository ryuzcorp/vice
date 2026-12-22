# combobox

> Searchable autocomplete and multi-select chips recipes for combobox pickers.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { combobox, comboboxChips, comboboxChip, comboboxChipRemove, comboboxInput, comboboxContent, comboboxList, comboboxEmpty, comboboxGroup, comboboxLabel, comboboxItem } from "coatx/combobox";`

## Recipes

- `comboboxStyles` — Compiled StyleX style map
- `combobox()` — Root combobox container
- `comboboxChips()` — Focus-ringed input field holding selected chips and filter input
- `comboboxChip()` — Selected token chip
- `comboboxChipRemove()` — Remove button inside a chip
- `comboboxInput()` — Inline text filter input
- `comboboxContent()` — Floating listbox popup surface
- `comboboxList()` — Scrollable options list
- `comboboxEmpty()` — Empty search state message
- `comboboxGroup()` — Option group wrapper
- `comboboxLabel()` — Muted group label
- `comboboxItem()` — Selectable option row (`highlighted`, `selected`, `disabled`)

## Options (`comboboxItem`)

- `highlighted?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `selected?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import {
  combobox,
  comboboxChip,
  comboboxChipRemove,
  comboboxChips,
  comboboxContent,
  comboboxEmpty,
  comboboxGroup,
  comboboxInput,
  comboboxItem,
  comboboxLabel,
  comboboxList,
} from "coatx/combobox";
```


Also exported: `comboboxStyles` — compiled StyleX maps for direct composition.
