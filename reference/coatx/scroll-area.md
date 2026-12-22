# scroll-area

> Scrollable viewport with custom vertical and horizontal scrollbar rails.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { scrollArea, scrollAreaViewport, scrollAreaScrollbar, scrollAreaThumb, scrollAreaCorner } from "coatx/scroll-area";`

## Recipes

- `scrollAreaStyles` — Compiled StyleX style map
- `scrollArea()` — Root scroll container
- `scrollAreaViewport()` — Scrollable viewport
- `scrollAreaScrollbar()` — Vertical or horizontal scrollbar rail
- `scrollAreaThumb()` — Draggable thumb handle
- `scrollAreaCorner()` — Intersection corner

## Options (`scrollAreaScrollbar`)

- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"vertical"`)

## Example

```tsx
import {
  ScrollArea,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@ilha/ui-sdk/scroll-area";
import {
  scrollArea,
  scrollAreaScrollbar,
  scrollAreaThumb,
  scrollAreaViewport,
} from "coatx/scroll-area";

export const LogPane = () => (
  <ScrollArea class={scrollArea()} style="height:200px">
    <ScrollAreaViewport class={scrollAreaViewport()}>...</ScrollAreaViewport>
    <ScrollAreaScrollbar orientation="vertical" class={scrollAreaScrollbar()}>
      <ScrollAreaThumb class={scrollAreaThumb()} />
    </ScrollAreaScrollbar>
  </ScrollArea>
);
```


Also exported: `scrollAreaStyles` — compiled StyleX maps for direct composition.
