# toggle

> Two-state pressed toggle button and horizontal/vertical toggle group.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { toggle, toggleGroup } from "coatx/toggle";`

## Recipes

- `toggleStyles` — Compiled StyleX style map
- `toggle()` — Toggle button recipe
- `toggleGroup()` — Group wrapper

## Options (`toggle`)

- `variant?`: `"default" | "outline" | undefined` (default `"default"`)
- `size?`: `"default" | "sm" | "lg" | undefined` (default `"default"`)
- `pressed?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Options (`toggleGroup`)

- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`)

## Example

```tsx
import { Toggle } from "@ilha/ui-sdk/toggle";
import { toggle } from "coatx/toggle";

export const BoldToggle = () => (
  <Toggle
    aria-label="Bold"
    class={toggle({ variant: "outline" })}
  >
    B
  </Toggle>
);
```


Also exported: `toggleStyles` — compiled StyleX maps for direct composition.
