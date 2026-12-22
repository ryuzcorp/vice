# hover-card

> A preview of what a link points to, shown when the pointer rests on the link or keyboard focus stays on it.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { HoverCard } from "@ilha/ui-sdk/hover-card";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/hover-card` — `hoverCardContent()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `HoverCard` (root) — A preview of what a link points to, shown when the pointer rests on the link or keyboard focus stays on it.
- `HoverCardArrow` — An arrow on the card's edge that points at its trigger.
- `HoverCardContent` — The card itself, positioned against its trigger.
- `HoverCardTrigger` — A link by default: pressing it follows the link, and hover or focus opens the card.

## Options (`HoverCard`)

- `container?`: `Element | DocumentFragment | null | undefined` — Renders the popup into this element instead of in place, like a container inside a shadow root or an iframe.
- `open?`: `boolean | undefined` — Whether the card is open.
- `defaultOpen?`: `boolean | undefined` (default `false`) — Whether the card starts open, when uncontrolled.
- `onOpenChange?`: `((open: boolean, details: ChangeDetails<HoverCardOpenChangeReason>) => void) | undefined` — Runs when the card wants to open or close.
- `onOpenChangeComplete?`: `((open: boolean) => void) | undefined` — Runs once the card has finished opening or closing, after any animation.
- `onPayloadChange?`: `((payload: unknown, details: ChangeDetails<HoverCardPayloadChangeReason>) => void) | undefined` — Runs when the payload the content shows changes: a trigger with another payload opens the card, or takes the open card over, which fires no `onOpenChange`, and so does a controller's `open({ payload })` on the open card.
- `delay?`: `number | undefined` (default `600`) — Milliseconds the pointer rests on the trigger, or keyboard focus stays on it, before the card opens.
- `closeDelay?`: `number | undefined` (default `300`) — Milliseconds before the card closes once the pointer leaves the trigger and the card.
- `disabled?`: `boolean | undefined` (default `false`) — Stops the card from opening.
- `controller?`: `PopupController<any, HoverCardOpenChangeReason, {}, string, HoverCardPayloadChangeReason> | undefined` — Opens, closes and inspects the card from anywhere, and connects triggers outside it.

## Example

```tsx
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ilha/ui-sdk/hover-card";
import { hoverCardContent } from "coatx/hover-card";

export function DemoHoverCard() {
  return (
    <HoverCard>
      <HoverCardTrigger href="https://example.com">Example</HoverCardTrigger>
      <HoverCardContent class={hoverCardContent()}>A preview of the linked page.</HoverCardContent>
    </HoverCard>
  );
}
```

