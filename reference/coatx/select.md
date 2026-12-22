# select

> Trigger button, floating listbox content, option items, groups, labels, and separators.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { selectTrigger, selectContent, selectItem, selectGroup, selectLabel, selectSeparator, selectValue } from "coatx/select";`

## Recipes

- `selectStyles` — Compiled StyleX style map
- `selectTrigger()` — Trigger button recipe
- `selectContent()` — Popup listbox surface
- `selectItem()` — Selectable option row
- `selectGroup()` — Option group container
- `selectLabel()` — Group heading label
- `selectSeparator()` — Divider between option groups
- `selectValue()` — Selected label or placeholder slot

## Options (`selectTrigger`)

- `size?`: `"default" | "sm" | undefined` (default `"default"`)
- `invalid?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Options (`selectItem`)

- `highlighted?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `selected?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Options (`selectValue`)

- `placeholder?`: `boolean | undefined` (default `false`)

## Example

```tsx
import {
  Select,
  SelectContent,
  SelectItem,
  SelectList,
  SelectTrigger,
  SelectValue,
} from "@ilha/ui-sdk/select";
import { selectContent, selectItem, selectTrigger, selectValue } from "coatx/select";

export const ThemeSelect = () => (
  <Select multiple={false} defaultValue="vega">
    <SelectTrigger aria-label="Theme" class={selectTrigger()}>
      <SelectValue class={selectValue()} />
    </SelectTrigger>
    <SelectContent class={selectContent()}>
      <SelectList>
        <SelectItem
          value="vega"
          class={selectItem()}
        >
          Neutral / Vega
        </SelectItem>
      </SelectList>
    </SelectContent>
  </Select>
)
```


Also exported: `selectStyles` — compiled StyleX maps for direct composition.
