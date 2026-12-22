# sheet

> Edge-anchored modal sheet panel supporting top, right, bottom, and left sides.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { sheetBackdrop, sheetContent, sheetHeader, sheetFooter, sheetTitle, sheetDescription, sheetClose } from "coatx/sheet";`

## Recipes

- `sheetStyles` — Compiled StyleX style map
- `sheetBackdrop()` — Dimmed backdrop
- `sheetContent()` — Edge-anchored drawer panel
- `sheetHeader()` — Header stack
- `sheetFooter()` — Bottom-pinned footer
- `sheetTitle()` — Heading slot
- `sheetDescription()` — Description copy slot
- `sheetClose()` — Dismiss button

## Options (`sheetContent`)

- `side?`: `"bottom" | "top" | "right" | "left" | undefined` (default `"right"`)

## Example

```tsx
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@ilha/ui-sdk/drawer";
import { button } from "coatx/button";
import {
  sheetBackdrop,
  sheetClose,
  sheetContent,
  sheetDescription,
  sheetHeader,
  sheetTitle,
} from "coatx/sheet";

export const SideSheet = () => (
  <Drawer side="right">
    <DrawerTrigger class={button({ variant: "outline" })}>Open sheet</DrawerTrigger>
    <DrawerBackdrop class={sheetBackdrop()} />
    <DrawerContent class={sheetContent({ side: "right" })}>
      <div class={sheetHeader()}>
        <DrawerTitle class={sheetTitle()}>Inspector</DrawerTitle>
        <DrawerDescription class={sheetDescription()}>
          Press Escape or click outside to close.
        </DrawerDescription>
      </div>
      <DrawerClose aria-label="Close" class={sheetClose()}>
        ×
      </DrawerClose>
    </DrawerContent>
  </Drawer>
);
```


Also exported: `sheetStyles` — compiled StyleX maps for direct composition.
