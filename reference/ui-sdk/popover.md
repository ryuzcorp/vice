# popover

> Rich content in a floating panel, opened from a button.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Popover } from "@ilha/ui-sdk/popover";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/popover` — `popoverContent()`, `popoverArrow()`, `popoverTitle()`, `popoverDescription()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Popover` (root) — Rich content in a floating panel, opened from a button.
- `PopoverArrow` — An arrow on the panel's edge that points at its trigger.
- `PopoverClose` — A button that closes the popover.
- `PopoverContent` — The panel itself, positioned against its trigger, named by its title and described by its description.
- `PopoverDescription` — Describes the popover while it's rendered.
- `PopoverShortcut` — Shows a trigger's shortcut, like `⌘I`, inside the trigger.
- `PopoverTitle` — The popover's title, which names it.
- `PopoverTrigger` — The button that opens the popover.

## Options (`Popover`)

- `container?`: `Element | DocumentFragment | null | undefined` — Renders the popup into this element instead of in place, like a container inside a shadow root or an iframe.
- `open?`: `boolean | undefined` — Whether the popover is open.
- `defaultOpen?`: `boolean | undefined` (default `false`) — Whether the popover starts open, when uncontrolled.
- `onOpenChange?`: `((open: boolean, details: ChangeDetails<PopoverOpenChangeReason>) => void) | undefined` — Runs when the popover wants to open or close.
- `onOpenChangeComplete?`: `((open: boolean) => void) | undefined` — Runs once the popover has finished opening or closing, after any animation.
- `onPayloadChange?`: `((payload: unknown, details: ChangeDetails<PopoverPayloadChangeReason>) => void) | undefined` — Runs when the payload the content shows changes: a trigger with another payload opens the popover, or takes the open popover over, which fires no `onOpenChange`, and so does a controller's `open({ payload })` on the open popover.
- `modal?`: `boolean | "trap-focus" | undefined` (default `false, or true while it presents as a sheet`) — `false`: the rest of the page stays usable, and focus leaving the popover closes it.
- `openOnHover?`: `boolean | undefined` (default `false`) — Whether resting the pointer on the trigger opens the popover.
- `delay?`: `number | undefined` (default `300`) — Milliseconds the pointer rests on the trigger before the popover opens, with `openOnHover`.
- `closeDelay?`: `number | undefined` (default `0`) — Milliseconds before the popover closes once the pointer leaves it and its trigger, with `openOnHover`.
- `presentation?`: `PresentationSetting<"popover"> | undefined` (default `"popover"`) — How the popover presents.
- `controller?`: `PopupController<any, PopoverOpenChangeReason, {}, string, PopoverPayloadChangeReason> | undefined` — Opens, closes and inspects the popover from anywhere, and connects triggers outside it.
- `dismissible?`: `boolean | undefined` (default `true`) — Whether Escape, an outside press, focus or the window leaving, Android's back gesture and a sheet's swipe can close it.
- `onDismissAttempt?`: `((details: { reason: "outside-press"; event?: MouseEvent | undefined; } | { reason: "escape-key"; event?: KeyboardEven …` — Runs when `dismissible` refused a dismissal made on purpose: Escape, an outside press, back or a swipe.

## Example

```tsx
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@ilha/ui-sdk/popover";
import { button } from "coatx/button";
import { popoverContent, popoverDescription, popoverTitle } from "coatx/popover";

export function DemoPopover() {
  return (
    <Popover>
      <PopoverTrigger class={button({ variant: "outline" })}>Details</PopoverTrigger>
      <PopoverContent class={popoverContent()}>
        <PopoverTitle class={popoverTitle()}>About this row</PopoverTitle>
        <PopoverDescription class={popoverDescription()}>Synced two minutes ago.</PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}
```

