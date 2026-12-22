# drawer

> A dialog presented as a sheet that slides in from an edge.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Drawer } from "@ilha/ui-sdk/drawer";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/drawer` — `drawerBackdrop()`, `drawerContent()`, `drawerHandle()`, `drawerHeader()`, `drawerFooter()`, `drawerTitle()`, `drawerDescription()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Drawer` (root) — A dialog presented as a sheet that slides in from an edge.
- `DrawerBackdrop` — A dim behind the drawer.
- `DrawerClose` — A button that closes the drawer.
- `DrawerContent` — The sheet itself, a dialog.
- `DrawerDescription` — Describes the drawer while it's rendered.
- `DrawerHandle` — The grabber.
- `DrawerOutlet` — An element that follows the drawer, like the page behind it: it plays its `keyframes` as the drawer expands and gets the `--drawer-*` variables.
- `DrawerShortcut` — Shows a trigger's shortcut, like `⌘K`, inside the trigger.
- `DrawerTitle` — The drawer's title, which names it.
- `DrawerTrigger` — The button that opens the drawer.

## Options (`Drawer`)

- `onOpenChangeComplete?`: `((open: boolean) => void) | undefined` — Runs once the dialog has finished opening or closing, after any animation.
- `open?`: `boolean | undefined` — Whether the dialog is open.
- `defaultOpen?`: `boolean | undefined` (default `false`) — Whether the dialog starts open, when uncontrolled.
- `container?`: `Element | DocumentFragment | null | undefined` — Renders the popup into this element instead of in place, like a container inside a shadow root or an iframe.
- `dismissible?`: `boolean | undefined` (default `true`) — Whether Escape, an outside press and Android's back gesture can close the dialog.
- `persistentElements?`: `(string | Element)[] | (() => Element[]) | undefined` — Elements that stay usable while the dialog makes the page inert, like a chat launcher or a password manager's button.
- `pendingAnnouncement?`: `string | undefined` (default `"Loading"`) — What screen readers hear once a Close part's action has been running for a second, so a slow action doesn't pass in silence.
- `onOpenChange?`: `((open: boolean, details: DialogOpenChangeDetails<DrawerOpenChangeReason>) => void) | undefined` — Runs when the drawer wants to open or close.
- `onPayloadChange?`: `((payload: unknown, details: ChangeDetails<DialogPayloadChangeReason>) => void) | undefined` — Runs when the payload the content shows changes: a trigger with another payload opens the drawer, or takes a non-modal drawer over while it's open, which fires no `onOpenChange`, and so does a controller's `open({ payload })` on the open drawer.
- `onDismissAttempt?`: `((details: DrawerDismissAttemptDetails) => void) | undefined` — Runs when a dismissal was refused because `dismissible` is false, including a swipe.
- `modal?`: `boolean | "trap-focus" | undefined` (default `true`) — `true`: the rest of the page is inert and doesn't scroll, focus is trapped, and an outside press only closes the drawer.
- `closeOnOutsidePress?`: `boolean | undefined` (default `true, or false while the drawer isn't modal`) — Whether pressing outside the drawer, like on its backdrop, closes it.
- `controller?`: `DrawerController<any, any> | undefined` — Opens, closes and moves the drawer from anywhere, and connects triggers and outlets outside it.
- `snapPoints?`: `SnapPoint[] | undefined` (default `["content"]`) — Where the drawer can rest, from the edge it comes from: a fraction of the screen up to 1, pixels above 1, `"…px"`, `"…rem"`, `"…%"`, or `"content"` for its own size.
- `snapPoint?`: `SnapPoint | null | undefined` — The snap point it rests on.
- `defaultSnapPoint?`: `number | "content" | `${number}px` | `${number}rem` | `${number}%` | undefined` (default `the first of `snapPoints``) — The snap point it opens at, when uncontrolled.
- `onSnapPointChange?`: `((snapPoint: SnapPoint, details: ChangeDetails<DrawerSnapPointChangeReason>) => void) | undefined` — Runs when the drawer moves to another snap point.
- `side?`: `"bottom" | "top" | "right" | "left" | "start" | "end" | "inline-start" | "inline-end" | undefined` (default `"bottom"`) — The edge it comes from.
- `modalAbove?`: `number | "content" | `${number}px` | `${number}rem` | `${number}%` | undefined` — At or below this snap point the page stays usable and undimmed, like Maps: no inert page, no scroll lock, no `aria-modal`, and presses beside the drawer reach the page.
- `driver?`: `"auto" | "pointer" | "scroll-snap" | undefined` (default `"auto"`) — How it moves.
- `expandOnScroll?`: `boolean | undefined` (default `true`) — Whether dragging toward a larger snap point on scrollable content moves the drawer first, until it's at its largest.
- `physics?`: `Partial<SheetPhysics> | undefined` — Overrides the motion: spring, projection, rubber band and dim.
- `themeColor?`: `boolean | undefined` (default `false`) — Whether `<meta name="theme-color">` dims with the backdrop, so Safari's toolbars darken too.
- `preventEdgeSwipe?`: `boolean | undefined` (default `false`) — Whether presses on the drawer near the screen's left and right edges are kept from starting iOS Safari's back and forward swipe.

## Example

```tsx
import { Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from "@ilha/ui-sdk/drawer";
import { button } from "coatx/button";
import { drawerBackdrop, drawerContent, drawerDescription, drawerTitle } from "coatx/drawer";

export function DemoDrawer() {
  return (
    <Drawer side="bottom">
      <DrawerTrigger class={button({ variant: "outline" })}>Filters</DrawerTrigger>
      <DrawerBackdrop class={drawerBackdrop()} />
      <DrawerContent class={drawerContent()}>
        <DrawerTitle class={drawerTitle()}>Filters</DrawerTitle>
        <DrawerDescription class={drawerDescription()}>Narrow the list.</DrawerDescription>
        <DrawerClose class={button({ variant: "outline" })}>Done</DrawerClose>
      </DrawerContent>
    </Drawer>
  );
}
```

