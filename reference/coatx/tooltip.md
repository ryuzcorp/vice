# tooltip

> High-contrast floating tooltip bubble and diamond pointer arrow.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { tooltipContent, tooltipArrow } from "coatx/tooltip";`

## Recipes

- `tooltipStyles` — Compiled StyleX style map
- `tooltipContent()` — Tooltip bubble recipe
- `tooltipArrow()` — Pointer arrow

## Example

```tsx
import { Tooltip, TooltipContent, TooltipTrigger } from "@ilha/ui-sdk/tooltip";
import { button } from "coatx/button";
import { tooltipContent } from "coatx/tooltip";

export const HintButton = () => (
  <Tooltip>
    <TooltipTrigger class={button({ size: "sm" })}>Hover</TooltipTrigger>
    <TooltipContent class={tooltipContent()}>Keyboard shortcut: ⌘K</TooltipContent>
  </Tooltip>
);
```


Also exported: `tooltipStyles` — compiled StyleX maps for direct composition.
