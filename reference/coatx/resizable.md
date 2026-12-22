# resizable

> Horizontal and vertical split-panel recipes with draggable handles pairing with @ilha/ui-sdk/resizable.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { resizablePanelGroup, resizablePanel, resizableHandle, resizableHandleGrip } from "coatx/resizable";`

## Recipes

- `resizableStyles` — Compiled StyleX style map
- `resizablePanelGroup()` — Flex panel group (`direction`: `"horizontal"`, `"vertical"`)
- `resizablePanel()` — Flexible split pane
- `resizableHandle()` — Draggable separator (`direction`, `dragging`)
- `resizableHandleGrip()` — Centered grip pill (`direction`)

## Options (`resizablePanelGroup`)

- `direction?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`)

## Options (`resizableHandle`)

- `direction?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`)
- `dragging?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Options (`resizableHandleGrip`)

- `direction?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`)

## Example

```tsx
import { Resizable, ResizableHandle, ResizablePanel } from "@ilha/ui-sdk/resizable";
import {
  resizableHandle,
  resizableHandleGrip,
  resizablePanel,
  resizablePanelGroup,
} from "coatx/resizable";

export const SplitWorkspace = () => (
  <Resizable orientation="horizontal" class={resizablePanelGroup()}>
    <ResizablePanel defaultSize={35} class={resizablePanel()}>
      Sidebar
    </ResizablePanel>
    <ResizableHandle
      aria-label="Resize panels"
      class={resizableHandle()}
    >
      <div class={resizableHandleGrip()} />
    </ResizableHandle>
    <ResizablePanel defaultSize={65} class={resizablePanel()}>
      Main pane
    </ResizablePanel>
  </Resizable>
);
```


Also exported: `resizableStyles` — compiled StyleX maps for direct composition.
