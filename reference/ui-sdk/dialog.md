# dialog

> A window over the page that asks for the user's attention.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Dialog } from "@ilha/ui-sdk/dialog";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/dialog` — `dialogBackdrop()`, `dialogContent()`, `dialogHeader()`, `dialogFooter()`, `dialogTitle()`, `dialogDescription()`, `dialogClose()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Dialog` (root) — A window over the page that asks for the user's attention.
- `DialogBackdrop` — A dim behind the dialog.
- `DialogClose` — A button that closes the dialog.
- `DialogContent` — The dialog itself, named by its title and described by its description.
- `DialogDescription` — Describes the dialog while it's rendered.
- `DialogShortcut` — Shows a trigger's shortcut, like `⌘K`, inside the trigger.
- `DialogTitle` — The dialog's title, which names it.
- `DialogTrigger` — The button that opens the dialog.
- `DialogViewport` — A full-screen element around the content, which goes into the top layer in its stead.

## Options (`Dialog`)

- `container?`: `Element | DocumentFragment | null | undefined` — Renders the popup into this element instead of in place, like a container inside a shadow root or an iframe.
- `open?`: `boolean | undefined` — Whether the dialog is open.
- `defaultOpen?`: `boolean | undefined` (default `false`) — Whether the dialog starts open, when uncontrolled.
- `onOpenChangeComplete?`: `((open: boolean) => void) | undefined` — Runs once the dialog has finished opening or closing, after any animation.
- `dismissible?`: `boolean | undefined` (default `true`) — Whether Escape, an outside press and Android's back gesture can close the dialog.
- `onDismissAttempt?`: `((details: DialogDismissAttemptDetails) => void) | undefined` — Runs when a dismissal was refused, because `dismissible` is false, an outside press doesn't close it, or a Close part's action is running.
- `persistentElements?`: `(string | Element)[] | (() => Element[]) | undefined` — Elements that stay usable while the dialog makes the page inert, like a chat launcher or a password manager's button.
- `pendingAnnouncement?`: `string | undefined` (default `"Loading"`) — What screen readers hear once a Close part's action has been running for a second, so a slow action doesn't pass in silence.
- `onOpenChange?`: `((open: boolean, details: DialogOpenChangeDetails<DialogOpenChangeReason>) => void) | undefined` — Runs when the dialog wants to open or close.
- `onPayloadChange?`: `((payload: unknown, details: ChangeDetails<DialogPayloadChangeReason>) => void) | undefined` — Runs when the payload the content shows changes: a trigger with another payload opens the dialog, or takes a non-modal dialog over while it's open, which fires no `onOpenChange`, and so does a controller's `open({ payload })` on the open dialog.
- `modal?`: `boolean | "trap-focus" | undefined` (default `true`) — `true`: the rest of the page is inert and doesn't scroll, focus is trapped, and an outside press only closes the dialog.
- `closeOnOutsidePress?`: `boolean | undefined` (default `true, or false when `modal` is false`) — Whether pressing outside the dialog, like on its backdrop, closes it.
- `presentation?`: `PresentationSetting<"dialog"> | undefined` (default `"dialog"`) — How the dialog presents.
- `controller?`: `PopupController<any, DialogOpenChangeReason, {}, any, DialogPayloadChangeReason> | undefined` — Opens, closes and inspects the dialog from anywhere, and connects triggers outside it.

## Example

```tsx
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@ilha/ui-sdk/dialog";
import { button } from "coatx/button";
import { dialogBackdrop, dialogContent, dialogDescription, dialogTitle } from "coatx/dialog";

export function DemoDialog() {
  return (
    <Dialog>
      <DialogTrigger class={button({ variant: "outline" })}>Open</DialogTrigger>
      <DialogBackdrop class={dialogBackdrop()} />
      <DialogContent class={dialogContent()}>
        <DialogTitle class={dialogTitle()}>Invite a teammate</DialogTitle>
        <DialogDescription class={dialogDescription()}>
          They get an email with a sign-in link.
        </DialogDescription>
        <DialogClose class={button({ variant: "outline" })}>Close</DialogClose>
      </DialogContent>
    </Dialog>
  );
}
```

