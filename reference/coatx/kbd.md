# kbd

> Monospace keyboard keycap badge and inline keycap group.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { kbd, kbdGroup } from "coatx/kbd";`

## Recipes

- `kbdStyles` — Compiled StyleX style map
- `kbd()` — Single keycap badge
- `kbdGroup()` — Inline cluster of keycaps

## Example

```tsx
import { kbd, kbdGroup } from "coatx/kbd";

export const ShortcutHint = () => (
  <span class={kbdGroup()}>
    <kbd class={kbd()}>⌘</kbd>
    <kbd class={kbd()}>K</kbd>
  </span>
);
```


Also exported: `kbdStyles` — compiled StyleX maps for direct composition.
