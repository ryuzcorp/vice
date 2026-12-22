# drawer

> Mobile-native bottom, top, left, and right drawer recipes with drag handle and safe-area padding.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { drawerBackdrop, drawerContent, drawerHandle, drawerHeader, drawerFooter, drawerTitle, drawerDescription } from "coatx/drawer";`

## Recipes

- `drawerStyles` — Compiled StyleX style map
- `drawerBackdrop()` — Dimmed fixed overlay backdrop
- `drawerContent()` — Sliding drawer panel (`direction`: `"bottom"`, `"top"`, `"left"`, `"right"`)
- `drawerHandle()` — Centered pill drag handle
- `drawerHeader()` — Centered title & description stack
- `drawerFooter()` — Bottom-aligned action stack
- `drawerTitle()` — Drawer heading
- `drawerDescription()` — Muted supporting description

## Options (`drawerContent`)

- `direction?`: `"bottom" | "top" | "right" | "left" | undefined` (default `"bottom"`)

## Example

```tsx
import {
  Drawer,
  DrawerBackdrop,
  DrawerContent,
  DrawerDescription,
  DrawerHandle,
  DrawerTitle,
  DrawerTrigger,
} from "@ilha/ui-sdk/drawer";
import { button } from "coatx/button";
import {
  drawerBackdrop,
  drawerContent,
  drawerDescription,
  drawerHandle,
  drawerHeader,
  drawerTitle,
} from "coatx/drawer";

export const MobileDrawer = () => (
  <Drawer side="bottom">
    <DrawerTrigger class={button({ variant: "outline" })}>Open</DrawerTrigger>
    <DrawerBackdrop class={drawerBackdrop()} />
    <DrawerContent class={drawerContent({ direction: "bottom" })}>
      <DrawerHandle aria-label="Drag handle" class={drawerHandle()} />
      <div class={drawerHeader()}>
        <DrawerTitle class={drawerTitle()}>Move goal</DrawerTitle>
        <DrawerDescription class={drawerDescription()}>Set your daily target.</DrawerDescription>
      </div>
    </DrawerContent>
  </Drawer>
);
```


Also exported: `drawerStyles` — compiled StyleX maps for direct composition.
