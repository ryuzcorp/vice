# resizable

> Panels separated by draggable handles, laid out in a row or a column.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Resizable } from "@ilha/ui-sdk/resizable";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/resizable` — `resizablePanelGroup()`, `resizablePanel()`, `resizableHandle()`, `resizableHandleGrip()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Resizable` (root) — Panels separated by draggable handles, laid out in a row or a column.
- `ResizableHandle` — The draggable bar between two panels.
- `ResizablePanel` — One panel, sized in pixels, percents, or shares of what's left.

## Options (`Resizable`)

- `disabled?`: `boolean | undefined` — Stops every handle: no drags, no keys, and handles leave the tab order.
- `step?`: `number | undefined` (default `1`) — How far an arrow key moves a handle, in percent.
- `controller?`: `ResizableController` — Resizes the group from anywhere.
- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`) — The direction panels are laid out in.
- `layout?`: `number[] | undefined` — Each panel's size in percent, in panel order, like `[25, 75]`.
- `defaultLayout?`: `number[] | undefined` — The layout at first, when uncontrolled.
- `onLayoutChange?`: `((layout: number[], details: ResizableLayoutChangeDetails) => void) | undefined` — Runs while the layout changes: on every frame of a drag and every key.
- `onLayoutCommit?`: `((layout: number[], details: ResizableLayoutCommitDetails) => void) | undefined` — Runs once an interaction that changed the layout ends: the pointer lifts, the key comes up, or a panel collapses.
- `largeStep?`: `number | undefined` (default `10`) — How far Shift with an arrow key moves a handle, in percent.
- `autoSaveId?`: `string | undefined` — Saves the layout when an interaction completes and restores it on the next visit, under this key.
- `storage?`: `ResizableStorage | undefined` (default `localStorage`) — Where `autoSaveId` saves: anything with `getItem` and `setItem`, like a cookie store a server can read.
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

## State (`ResizableState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `orientation`: `"horizontal" | "vertical"` — The direction panels are laid out in.
- `disabled`: `boolean` — Whether the group is disabled.
- `dragging`: `boolean` — Whether a handle is being dragged.
- `layout`: `number[]` — Each panel's size in percent.

## Example

```tsx
import { Resizable, ResizableHandle, ResizablePanel } from "@ilha/ui-sdk/resizable";
import { resizableHandle, resizablePanel, resizablePanelGroup } from "coatx/resizable";

export function DemoResizable() {
  return (
    <Resizable class={resizablePanelGroup()}>
      <ResizablePanel defaultSize={50} class={resizablePanel()}>Sidebar</ResizablePanel>
      <ResizableHandle aria-label="Resize" class={resizableHandle()} />
      <ResizablePanel defaultSize={50} class={resizablePanel()}>Main</ResizablePanel>
    </Resizable>
  );
}
```

