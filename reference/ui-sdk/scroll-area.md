# scroll-area

> A viewport with its own scrollbars, which stay still while the content scrolls under them.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { ScrollArea } from "@ilha/ui-sdk/scroll-area";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/scroll-area` — `scrollArea()`, `scrollAreaViewport()`, `scrollAreaScrollbar()`, `scrollAreaThumb()`, `scrollAreaCorner()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `ScrollArea` (root) — A viewport with its own scrollbars, which stay still while the content scrolls under them.
- `ScrollAreaContent` — The content that scrolls, in the viewport.
- `ScrollAreaCorner` — Where a horizontal and a vertical scrollbar meet.
- `ScrollAreaScrollToEnd` — A button that scrolls to the end.
- `ScrollAreaScrollbar` — One scrollbar, in an orientation of its own.
- `ScrollAreaThumb` — The thumb that drags its scrollbar's viewport.
- `ScrollAreaViewport` — What scrolls: the scroll container, sized by its content.

## Options (`ScrollArea`)

- `type?`: `"scroll" | "auto" | "always" | "hover" | undefined` (default `"hover"`) — When the scrollbars show: "auto" whenever the content overflows, "always" even when it doesn't, "scroll" while scrolling, and "hover" while scrolling or while the pointer is over the scroll area.
- `controller?`: `ScrollAreaController` — Drives it from anywhere.
- `scrollHideDelay?`: `number | undefined` (default `600`) — How long scrollbars stay after they stop being needed, in ms, with "scroll" and "hover".
- `stickToEnd?`: `boolean | undefined` (default `false`) — Keeps the end in view while the content grows, like a chat or streamed output: it starts at the bottom and stays there.
- `id?`: `string | number | boolean | null | undefined`
- `title?`: `string | number | boolean | null | undefined`
- `lang?`: `string | number | boolean | null | undefined`
- `dir?`: `string | number | boolean | null | undefined`
- `hidden?`: `string | number | boolean | null | undefined`
- `tabindex?`: `string | number | null | undefined`
- `role?`: `string | number | boolean | null | undefined`
- `slot?`: `string | number | boolean | null | undefined`
- `part?`: `string | number | boolean | null | undefined`
- `accesskey?`: `string | number | boolean | null | undefined`
- `contenteditable?`: `string | number | boolean | null | undefined`
- `draggable?`: `string | number | boolean | null | undefined`
- `spellcheck?`: `string | number | boolean | null | undefined`
- `translate?`: `string | number | boolean | null | undefined`
- `inert?`: `string | number | boolean | null | undefined`
- `popover?`: `string | number | boolean | null | undefined`
- `autofocus?`: `string | number | boolean | null | undefined`

## State (`ScrollAreaState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `overflowX`: `boolean` — Whether the content is wider than the viewport.
- `overflowY`: `boolean` — Whether the content is taller than the viewport.
- `atStart`: `boolean` — Whether the view is at the start of the scroll area: the top, or the inline start when only the horizontal axis overflows.
- `atEnd`: `boolean` — Whether the view is at the end of the scroll area: the bottom, or the inline end when only the horizontal axis overflows.
- `scrolling`: `boolean` — Whether the user is scrolling now.
- `hovering`: `boolean` — Whether a mouse or pen is over the scroll area.
- `sticking`: `boolean` — Whether the view follows the end as the content grows, with `stickToEnd`.

## Example

```tsx
import { ScrollArea, ScrollAreaContent, ScrollAreaScrollbar, ScrollAreaThumb, ScrollAreaViewport } from "@ilha/ui-sdk/scroll-area";
import { scrollArea, scrollAreaScrollbar, scrollAreaThumb, scrollAreaViewport } from "coatx/scroll-area";

export function DemoScrollArea() {
  return (
    <ScrollArea class={scrollArea()}>
      <ScrollAreaViewport class={scrollAreaViewport()}>
        <ScrollAreaContent>Tall content goes here.</ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar orientation="vertical" class={scrollAreaScrollbar()}>
        <ScrollAreaThumb class={scrollAreaThumb()} />
      </ScrollAreaScrollbar>
    </ScrollArea>
  );
}
```

