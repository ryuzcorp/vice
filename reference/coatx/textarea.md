# textarea

> Multi-line text input styled with matching focus ring and invalid states.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { textarea } from "coatx/textarea";`

## Recipes

- `textareaStyles` — Compiled StyleX style map
- `textarea()` — Textarea recipe

## Options (`textarea`)

- `invalid?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import { textarea } from "coatx/textarea";

export const BioField = () => (
  <textarea rows={4} placeholder="Write a short bio..." class={textarea()} />
);
```


Also exported: `textareaStyles` — compiled StyleX maps for direct composition.
