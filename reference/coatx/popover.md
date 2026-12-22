# popover

> Floating popover card with directional arrow, title, and description slots.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { popoverContent, popoverArrow, popoverTitle, popoverDescription } from "coatx/popover";`

## Recipes

- `popoverStyles` — Compiled StyleX style map
- `popoverContent()` — Floating popover panel
- `popoverArrow()` — Pointer arrow tip
- `popoverTitle()` — Popover heading
- `popoverDescription()` — Popover body copy

## Example

```tsx
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@ilha/ui-sdk/popover";
import { button } from "coatx/button";
import { popoverContent, popoverTitle } from "coatx/popover";

export const InfoPopover = () => (
  <Popover>
    <PopoverTrigger class={button({ variant: "outline" })}>Info</PopoverTrigger>
    <PopoverContent class={popoverContent()}>
      <PopoverTitle class={popoverTitle()}>Details</PopoverTitle>
    </PopoverContent>
  </Popover>
);
```


Also exported: `popoverStyles` — compiled StyleX maps for direct composition.
