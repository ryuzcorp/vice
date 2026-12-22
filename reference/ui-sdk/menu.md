# menu

> A list of actions and options, opened from a button or a right-click.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Menu } from "@ilha/ui-sdk/menu";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/menu` — `menuContent()`, `menuItem()`, `menuCheckboxItem()`, `menuRadioItem()`, `menuLabel()`, `menuSeparator()`, `menuShortcut()`, `menuSubTrigger()`, `menubar()`, `menubarTrigger()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Menu` (root) — A list of actions and options, opened from a button or a right-click.
- `MenuArrow` — An arrow on the content's edge that points at the trigger.
- `MenuCheckboxItem` — An item that checks and unchecks an option.
- `MenuContent` — The popup that holds the items, positioned against the trigger that opened it.
- `MenuContextTrigger` — An area that opens the menu at the pointer on a right-click or a long press, and on Shift+F10.
- `MenuGroup` — A group of items, named by its `MenuGroupLabel`.
- `MenuGroupLabel` — The group's heading, which names the group.
- `MenuItem` — An action.
- `MenuItemIcon` — An icon inside an item or a submenu trigger.
- `MenuItemIndicator` — The check or dot inside a checkbox or radio item.
- `MenuItems` — Renders a data menu's items as bare parts.
- `MenuRadioGroup` — Radio items that share one value.
- `MenuRadioItem` — An item in a `MenuRadioGroup`.
- `MenuSeparator` — A line between items or groups.
- `MenuShortcut` — Shows the keys of an item's shortcut, like `⌘S`, inside the item.
- `MenuSub` — A submenu.
- `MenuSubContent` — The submenu's popup, positioned beside its trigger.
- `MenuSubTrigger` — The item that opens its submenu.
- `MenuTrigger` — The button that opens the menu.

## Options (`Menu`)

- `container?`: `Element | DocumentFragment | null | undefined` — Renders the popup into this element instead of in place, like a container inside a shadow root or an iframe.
- `open?`: `boolean | undefined` — Whether the menu is open.
- `defaultOpen?`: `boolean | undefined` (default `false`) — Whether the menu starts open, when uncontrolled.
- `onOpenChange?`: `((open: boolean, details: ChangeDetails<MenuOpenChangeReason>) => void) | undefined` — Runs when the menu wants to open or close.
- `onOpenChangeComplete?`: `((open: boolean) => void) | undefined` — Runs once the menu has finished opening or closing, after any animation.
- `onPayloadChange?`: `((payload: unknown, details: ChangeDetails<MenuPayloadChangeReason>) => void) | undefined` — Runs when the payload the content shows changes: a trigger or context area with another payload opens the menu, or takes the open menu over, which fires no `onOpenChange`, and so does a controller's `open({ payload })` on the open menu.
- `onAction?`: `((value: string, details: MenuActionDetails) => unknown) | undefined` — Runs for every plain item, including items in submenus, with the item's value.
- `pendingAnnouncement?`: `string | undefined` (default `"Loading"`) — What screen readers hear once an item has been pending for a second, so a slow action doesn't pass in silence.
- `onCheckedChange?`: `((checked: boolean, details: MenuCheckedChangeDetails) => void) | undefined` — Runs when any checkbox item in the menu or its submenus toggles, with the item's value in `details.value`.
- `onValueChange?`: `((value: string, details: MenuValueChangeDetails) => void) | undefined` — Runs when any radio group in the menu or its submenus changes, with the group in `details.group`.
- `items?`: `MenuData | undefined` — The menu as data.
- `itemShortcuts?`: `boolean | undefined` (default `true`) — Whether a data menu runs its items' shortcuts while closed.
- `loop?`: `boolean | undefined` (default `true`) — Whether arrow keys wrap from the last item to the first.
- `delay?`: `number | undefined` (default `100`) — Milliseconds the pointer rests on a submenu trigger before its submenu opens.
- `presentation?`: `PresentationSetting<"popover"> | undefined` (default `"popover"`) — How the menu presents.
- `controller?`: `PopupController<any, MenuOpenChangeReason, MenuOpenOptions, string, MenuPayloadChangeReason> | undefined` — Opens, closes and inspects the menu from anywhere, and connects triggers outside it.
- `modal?`: `boolean | "pointer" | undefined` (default `"pointer", or true while it presents as a sheet`) — `"pointer"`: an outside press only closes the menu.
- `dismissible?`: `boolean | undefined` (default `true`) — Whether Escape, an outside press, focus or the window leaving, Android's back gesture and a sheet's swipe can close it.
- `onDismissAttempt?`: `((details: { reason: "outside-press"; event?: MouseEvent | undefined; } | { reason: "escape-key"; event?: KeyboardEven …` — Runs when `dismissible` refused a dismissal made on purpose: Escape, an outside press, back or a swipe.

## Example

```tsx
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@ilha/ui-sdk/menu";
import { button } from "coatx/button";
import { menuContent, menuItem, menuSeparator } from "coatx/menu";

export function DemoMenu() {
  return (
    <Menu>
      <MenuTrigger class={button({ variant: "outline" })}>Actions</MenuTrigger>
      <MenuContent class={menuContent()}>
        <MenuItem value="edit" onSelect={() => console.log("edit")} class={menuItem()}>Edit</MenuItem>
        <MenuItem value="share" onSelect={() => console.log("share")} class={menuItem()}>Share</MenuItem>
        <MenuSeparator class={menuSeparator()} />
        <MenuItem value="delete" onSelect={() => console.log("delete")} class={menuItem()}>Delete</MenuItem>
      </MenuContent>
    </Menu>
  );
}
```

