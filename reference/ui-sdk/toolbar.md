# toolbar

> Buttons, links and inputs in a row, with one tab stop and arrow keys between them.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Toolbar } from "@ilha/ui-sdk/toolbar";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/button-group` — `buttonGroup()`, `buttonGroupSeparator()`, `buttonGroupText()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Toolbar` (root) — Buttons, links and inputs in a row, with one tab stop and arrow keys between them.
- `ToolbarButton` — A button in a toolbar.
- `ToolbarGroup` — Buttons that share a label, and are disabled together.
- `ToolbarInput` — An input in a toolbar.
- `ToolbarLink` — A link in a toolbar.
- `ToolbarSeparator` — A line between buttons.

## Options (`Toolbar`)

- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`) — Which arrow keys move between items: left and right, or up and down.
- `loop?`: `boolean | undefined` (default `true`) — Whether arrow keys wrap from the last item to the first.
- `disabled?`: `boolean | undefined` (default `false`) — Stops every item from being used.
- `controller?`: `ToolbarController` — Focuses the toolbar from anywhere.

## State (`ToolbarState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `orientation`: `ToolbarOrientation` — The toolbar's `orientation` option: `"vertical"`, or `"horizontal"` for anything else.
- `disabled`: `boolean` — Whether the whole toolbar is disabled, by its `disabled` option or a disabled fieldset around it.

## Example

```tsx
import { Button } from "@ilha/ui-sdk/button";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@ilha/ui-sdk/toolbar";
import { button } from "coatx/button";
import { buttonGroup, buttonGroupSeparator } from "coatx/button-group";

export function DemoToolbar() {
  return (
    <Toolbar aria-label="Editor" class={buttonGroup()}>
      <ToolbarGroup aria-label="Style">
        <ToolbarButton aria-label="Bold" class={button({ variant: "ghost", size: "iconSm" })}>B</ToolbarButton>
        <ToolbarButton aria-label="Italic" class={button({ variant: "ghost", size: "iconSm" })}>I</ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator class={buttonGroupSeparator()} />
      <Button class={button({ variant: "ghost", size: "sm" })}>Publish</Button>
    </Toolbar>
  );
}
```

