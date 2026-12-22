# alert-dialog

> A modal dialog that interrupts the user with something important and waits for an answer, like "Delete this file?".

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { AlertDialog } from "@ilha/ui-sdk/alert-dialog";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/dialog` — `dialogBackdrop()`, `dialogContent()`, `dialogHeader()`, `dialogFooter()`, `dialogTitle()`, `dialogDescription()`, `dialogClose()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `AlertDialog` (root) — A modal dialog that interrupts the user with something important and waits for an answer, like "Delete this file?".
- `AlertDialogBackdrop` — 
- `AlertDialogClose` — A button that closes the alert dialog, like Cancel or Delete.
- `AlertDialogContent` — The alert dialog itself, with the `alertdialog` role, named by its title.
- `AlertDialogDescription` — Describes the alert dialog while it's rendered.
- `AlertDialogShortcut` — Shows a trigger's shortcut inside the trigger.
- `AlertDialogTitle` — The alert dialog's title, which names it.
- `AlertDialogTrigger` — The button that opens the alert dialog.

## Options (`AlertDialog`)

- `container?`: `Element | DocumentFragment | null | undefined` — Renders the popup into this element instead of in place, like a container inside a shadow root or an iframe.
- `open?`: `boolean | undefined` — Whether the dialog is open.
- `defaultOpen?`: `boolean | undefined` (default `false`) — Whether the dialog starts open, when uncontrolled.
- `onOpenChangeComplete?`: `((open: boolean) => void) | undefined` — Runs once the dialog has finished opening or closing, after any animation.
- `dismissible?`: `boolean | undefined` (default `true`) — Whether Escape, an outside press and Android's back gesture can close the dialog.
- `onDismissAttempt?`: `((details: DialogDismissAttemptDetails) => void) | undefined` — Runs when a dismissal was refused, because `dismissible` is false, an outside press doesn't close it, or a Close part's action is running.
- `persistentElements?`: `(string | Element)[] | (() => Element[]) | undefined` — Elements that stay usable while the dialog makes the page inert, like a chat launcher or a password manager's button.
- `pendingAnnouncement?`: `string | undefined` (default `"Loading"`) — What screen readers hear once a Close part's action has been running for a second, so a slow action doesn't pass in silence.
- `onOpenChange?`: `((open: boolean, details: DialogOpenChangeDetails<AlertDialogOpenChangeReason>) => void) | undefined` — Runs when the alert dialog wants to open or close.
- `onPayloadChange?`: `((payload: unknown, details: ChangeDetails<DialogPayloadChangeReason>) => void) | undefined` — Runs when a trigger or a controller with another payload opens the alert dialog, before `onOpenChange`, or a controller's `open({ payload })` gives the open one another payload.
- `controller?`: `PopupController<any, AlertDialogOpenChangeReason, {}, any, DialogPayloadChangeReason> | undefined` — Opens, closes and inspects the alert dialog from anywhere.

## Example

```tsx
import { AlertDialog, AlertDialogBackdrop, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger } from "@ilha/ui-sdk/alert-dialog";
import { button } from "coatx/button";
import { dialogBackdrop, dialogClose, dialogContent, dialogDescription, dialogTitle } from "coatx/dialog";

export function DemoAlertDialog() {
  return (
    <AlertDialog>
      <AlertDialogTrigger class={button({ variant: "destructive" })}>Delete file</AlertDialogTrigger>
      <AlertDialogBackdrop class={dialogBackdrop()} />
      <AlertDialogContent class={dialogContent()}>
        <AlertDialogTitle class={dialogTitle()}>Delete this file?</AlertDialogTitle>
        <AlertDialogDescription class={dialogDescription()}>
          This cannot be undone.
        </AlertDialogDescription>
        <AlertDialogClose class={button({ variant: "outline" })}>Cancel</AlertDialogClose>
        <AlertDialogClose action={() => console.log("deleted")} class={button({ variant: "destructive" })}>
          Delete
        </AlertDialogClose>
      </AlertDialogContent>
    </AlertDialog>
  );
}
```

