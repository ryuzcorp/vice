# menu

> Dropdown menu, context menu, submenu, and horizontal menubar recipes.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { menuContent, menuItem, menuCheckboxItem, menuRadioItem, menuLabel, menuSeparator, menuShortcut, menuSubTrigger, menubar, menubarTrigger } from "coatx/menu";`

## Recipes

- `menuStyles` — Compiled StyleX style map
- `menuContent()` — Floating menu panel
- `menuItem()` — Action row (supports highlighted, destructive, inset, disabled)
- `menuCheckboxItem()` — Checkable menu item
- `menuRadioItem()` — Radio menu item
- `menuLabel()` — Section heading label
- `menuSeparator()` — Horizontal divider
- `menuShortcut()` — Right-aligned shortcut hint
- `menuSubTrigger()` — Submenu trigger item
- `menubar()` — Horizontal menubar container
- `menubarTrigger()` — Top-level menubar trigger

## Options (`menuItem`)

- `highlighted?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `destructive?`: `boolean | undefined` (default `false`)
- `inset?`: `boolean | undefined` (default `false`)
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Options (`menuCheckboxItem`)

- `highlighted?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Options (`menuRadioItem`)

- `highlighted?`: `boolean | undefined` — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` — Set automatically from data-* on ui-sdk parts.

## Options (`menuLabel`)

- `inset?`: `boolean | undefined` (default `false`)

## Options (`menuSubTrigger`)

- `highlighted?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `open?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `inset?`: `boolean | undefined` (default `false`)
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Options (`menubarTrigger`)

- `active?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import { Menu, MenuContent, MenuItem, MenuShortcut, MenuTrigger } from "@ilha/ui-sdk/menu";
import { button } from "coatx/button";
import { menuContent, menuItem, menuShortcut } from "coatx/menu";

export const ActionMenu = () => (
  <Menu>
    <MenuTrigger class={button({ variant: "outline" })}>Actions</MenuTrigger>
    <MenuContent class={menuContent()}>
      <MenuItem class={menuItem()}>
        Duplicate <MenuShortcut class={menuShortcut()}>⌘D</MenuShortcut>
      </MenuItem>
    </MenuContent>
  </Menu>
);
```


Also exported: `menuStyles` — compiled StyleX maps for direct composition.
