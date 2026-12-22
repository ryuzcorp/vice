# dialog

> Centered modal dialog and alert dialog backdrop, panel, header, footer, and close button.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { dialogBackdrop, dialogContent, dialogHeader, dialogFooter, dialogTitle, dialogDescription, dialogClose } from "coatx/dialog";`

## Recipes

- `dialogStyles` — Compiled StyleX style map
- `dialogBackdrop()` — Dimmed viewport backdrop
- `dialogContent()` — Centered modal surface (sm, default, lg, xl)
- `dialogHeader()` — Title + description stack
- `dialogFooter()` — Right-aligned footer actions
- `dialogTitle()` — Dialog heading
- `dialogDescription()` — Dialog description copy
- `dialogClose()` — Top-right dismiss button

## Options (`dialogContent`)

- `size?`: `"default" | "sm" | "lg" | "xl" | undefined` (default `"default"`)

## Example

```tsx
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ilha/ui-sdk/dialog";
import { button } from "coatx/button";
import {
  dialogBackdrop,
  dialogClose,
  dialogContent,
  dialogDescription,
  dialogHeader,
  dialogTitle,
} from "coatx/dialog";

export const ConfirmModal = () => (
  <Dialog>
    <DialogTrigger class={button({ variant: "outline" })}>Open</DialogTrigger>
    <DialogBackdrop class={dialogBackdrop()} />
    <DialogContent class={dialogContent({ size: "sm" })}>
      <div class={dialogHeader()}>
        <DialogTitle class={dialogTitle()}>Confirm</DialogTitle>
        <DialogDescription class={dialogDescription()}>Proceed with publish?</DialogDescription>
      </div>
      <DialogClose aria-label="Close" class={dialogClose()}>
        ×
      </DialogClose>
    </DialogContent>
  </Dialog>
);
```


Also exported: `dialogStyles` — compiled StyleX maps for direct composition.
