# menubar

> A row of menus, like a desktop app's: one tab stop, arrow keys between the triggers and between open menus.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Menubar } from "@ilha/ui-sdk/menubar";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/menu` — `menuContent()`, `menuItem()`, `menuCheckboxItem()`, `menuRadioItem()`, `menuLabel()`, `menuSeparator()`, `menuShortcut()`, `menuSubTrigger()`, `menubar()`, `menubarTrigger()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Menubar` (root) — A row of menus, like a desktop app's: one tab stop, arrow keys between the triggers and between open menus.

## Options (`Menubar`)

- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`) — Which arrow keys move between menus: left and right, or up and down.
- `loop?`: `boolean | undefined` (default `true`) — Whether arrow keys wrap from the last menu to the first, between triggers and between open menus.
- `disabled?`: `boolean | undefined` (default `false`) — Stops every menu from opening.
- `modal?`: `boolean | "pointer" | undefined` (default `"pointer"`) — The `modal` setting of every menu in the menubar that doesn't set its own.
- `controller?`: `MenubarController` — Opens, closes and focuses the menubar from anywhere.

## State (`MenubarState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `orientation`: `MenubarOrientation` — Which arrow keys move between menus, from the `orientation` option.
- `disabled`: `boolean` — Whether the whole menubar is disabled.
- `open`: `boolean` — Whether one of its menus is open.
- `modal`: `boolean | "pointer"` — The modal setting its menus inherit.

## Example

```tsx
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ilha/ui-sdk/menu";
import { Menubar } from "@ilha/ui-sdk/menubar";
import { menuContent, menuItem } from "coatx/menu";
import { menubar, menubarTrigger } from "coatx/menu";

export function DemoMenubar() {
  return (
    <Menubar class={menubar()}>
      <Menu>
        <MenuTrigger class={menubarTrigger()}>File</MenuTrigger>
        <MenuContent class={menuContent()}>
          <MenuItem value="new" onSelect={() => console.log("new")} class={menuItem()}>New</MenuItem>
          <MenuItem value="open" onSelect={() => console.log("open")} class={menuItem()}>Open</MenuItem>
        </MenuContent>
      </Menu>
    </Menubar>
  );
}
```

