# input

> Single-line text input, grouped container, and prefix/suffix addons.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { input, inputGroup, inputAddon } from "coatx/input";`

## Recipes

- `inputStyles` — Compiled StyleX style map
- `input()` — Text input recipe
- `inputGroup()` — Flex wrapper grouping an input with addons
- `inputAddon()` — Muted prefix or suffix addon slot

## Options (`input`)

- `size?`: `"default" | "sm" | "lg" | undefined` (default `"default"`)
- `invalid?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import { input, inputAddon, inputGroup } from "coatx/input";

export const DomainInput = () => (
  <div class={inputGroup()}>
    <span class={inputAddon()}>https://</span>
    <input type="text" placeholder="example.com" class={input({ size: "sm" })} />
  </div>
);
```


Also exported: `inputStyles` — compiled StyleX maps for direct composition.
