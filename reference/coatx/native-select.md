# native-select

> Styled native HTML select element with coarse-pointer sizing and custom chevron slot.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { nativeSelect, nativeSelectWrapper, nativeSelectIcon } from "coatx/native-select";`

## Recipes

- `nativeSelectStyles` — Compiled StyleX style map
- `nativeSelect()` — Styled `<select>` (`size`: `"default"`, `"sm"`; `invalid`, `disabled`)
- `nativeSelectWrapper()` — Relative wrapper positioning the trailing chevron icon
- `nativeSelectIcon()` — Non-interactive trailing chevron indicator

## Options (`nativeSelect`)

- `size?`: `"default" | "sm" | undefined` (default `"default"`)
- `invalid?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import { nativeSelect, nativeSelectIcon, nativeSelectWrapper } from "coatx/native-select";

export const RuntimeSelect = () => (
  <div class={nativeSelectWrapper()}>
    <select aria-label="Runtime" class={nativeSelect()}>
      <option value="bun">Bun</option>
      <option value="node">Node.js</option>
      <option value="deno">Deno</option>
    </select>
    <span class={nativeSelectIcon()}>▾</span>
  </div>
);
```


Also exported: `nativeSelectStyles` — compiled StyleX maps for direct composition.
