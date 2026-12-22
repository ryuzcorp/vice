# tooltip

> A hint that follows its trigger's shortcut: hover or focus the trigger and it appears.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Tooltip } from "@ilha/ui-sdk/tooltip";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/tooltip` — `tooltipContent()`, `tooltipArrow()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Tooltip` (root) — A hint that follows its trigger's shortcut: hover or focus the trigger and it appears.
- `TooltipArrow` — An arrow on the hint's edge that points at its trigger.
- `TooltipContent` — The hint itself, positioned against its trigger.
- `TooltipShortcut` — Shows a trigger's shortcut, like `⌘I`, inside the trigger.
- `TooltipTrigger` — What the tooltip explains.

## Options (`Tooltip`)

- `container?`: `Element | DocumentFragment | null | undefined` — Renders the popup into this element instead of in place, like a container inside a shadow root or an iframe.
- `open?`: `boolean | undefined` — Whether the tooltip is open.
- `defaultOpen?`: `boolean | undefined` (default `false`) — Whether the tooltip starts open, when uncontrolled.
- `onOpenChange?`: `((open: boolean, details: ChangeDetails<TooltipOpenChangeReason>) => void) | undefined` — Runs when the tooltip wants to open or close.
- `onOpenChangeComplete?`: `((open: boolean) => void) | undefined` — Runs once the tooltip has finished opening or closing, after any animation.
- `onPayloadChange?`: `((payload: unknown, details: ChangeDetails<TooltipPayloadChangeReason>) => void) | undefined` — Runs when the payload the content shows changes: a trigger with another payload opens the tooltip, or takes the open tooltip over, which fires no `onOpenChange`, and so does a controller's `open({ payload })` on the open tooltip.
- `delay?`: `number | undefined` (default `600`) — Milliseconds the pointer rests on the trigger before the tooltip opens.
- `closeDelay?`: `number | undefined` (default `0`) — Milliseconds before the tooltip closes once the pointer leaves the trigger and the tooltip.
- `disabled?`: `boolean | undefined` (default `false`) — Stops the tooltip from opening.
- `toggleable?`: `boolean | undefined` (default `false`) — Whether pressing the trigger opens and closes the tooltip, so touch screens can show it too.
- `closeOnPress?`: `boolean | undefined` (default `true`) — Whether pressing the trigger closes the tooltip.
- `type?`: `"label" | "description" | undefined` — Whether the tooltip names its trigger (`"label"`) or adds a description to it (`"description"`).
- `shortcut?`: `string | undefined` — The keyboard shortcut of what the trigger does, like `"mod+s"`, as a hint.
- `controller?`: `PopupController<any, TooltipOpenChangeReason, {}, string, TooltipPayloadChangeReason> | undefined` — Opens, closes and inspects the tooltip from anywhere, and connects triggers outside it.

## Example

```tsx
import { Tooltip, TooltipContent, TooltipTrigger } from "@ilha/ui-sdk/tooltip";
import { button } from "coatx/button";
import { tooltipContent } from "coatx/tooltip";

export function DemoTooltip() {
  return (
    <Tooltip>
      <TooltipTrigger class={button({ variant: "outline", size: "icon" })}>?</TooltipTrigger>
      <TooltipContent class={tooltipContent()}>Keyboard shortcut: ⌘K</TooltipContent>
    </Tooltip>
  );
}
```

