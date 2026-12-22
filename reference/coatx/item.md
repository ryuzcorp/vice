# item

> Flexible list, media, and action row recipes with outline and muted surface variants.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { item, itemGroup, itemMedia, itemContent, itemTitle, itemDescription, itemActions, itemSeparator } from "coatx/item";`

## Recipes

- `itemStyles` — Compiled StyleX style map
- `item()` — Row container (`variant`: `"default"`, `"outline"`, `"muted"`; `size`: `"default"`, `"sm"`; `interactive`, `selected`, `disabled`)
- `itemGroup()` — Vertical stack of items
- `itemMedia()` — Leading media slot (`variant`: `"default"`, `"icon"`, `"image"`)
- `itemContent()` — Flexible title & description column
- `itemTitle()` — Primary item heading
- `itemDescription()` — Muted supporting description
- `itemActions()` — Right-aligned trailing actions container
- `itemSeparator()` — Horizontal divider between items

## Options (`item`)

- `variant?`: `"default" | "outline" | "muted" | undefined` (default `"default"`)
- `size?`: `"default" | "sm" | undefined` (default `"default"`)
- `interactive?`: `boolean | undefined` (default `false`)
- `selected?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Options (`itemMedia`)

- `variant?`: `"default" | "icon" | "image" | undefined` (default `"default"`)

## Example

```tsx
import {
  item,
  itemActions,
  itemContent,
  itemDescription,
  itemGroup,
  itemMedia,
  itemSeparator,
  itemTitle,
} from "coatx/item";

export const SettingsRow = () => (
  <div class={itemGroup()}>
    <div class={item({ variant: "outline", interactive: true })}>
      <div class={itemMedia({ variant: "icon" })}>◈</div>
      <div class={itemContent()}>
        <div class={itemTitle()}>Design tokens</div>
        <p class={itemDescription()}>Semantic oklch colors and motion curves.</p>
      </div>
      <div class={itemActions()}>Edit</div>
    </div>
    <hr class={itemSeparator()} />
  </div>
);
```


Also exported: `itemStyles` — compiled StyleX maps for direct composition.
