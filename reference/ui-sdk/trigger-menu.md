# trigger-menu

> A menu that opens while typing a trigger, like `@` for mentions.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { TriggerMenu } from "@ilha/ui-sdk/trigger-menu";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/command` — `command()`, `commandDialogContent()`, `commandDialogRoot()`, `commandInputWrapper()`, `commandInput()`, `commandList()`, `commandEmpty()`, `commandGroup()`, `commandGroupHeading()`, `commandItem()`, `commandSeparator()`, `commandShortcut()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `TriggerMenu` (root) — A menu that opens while typing a trigger, like `@` for mentions.
- `TriggerMenuContent` — The popup that holds the list, positioned against the caret.
- `TriggerMenuEmpty` — What shows when no item matches the query.
- `TriggerMenuGroup` — Items under one heading.
- `TriggerMenuGroupLabel` — A group's heading.
- `TriggerMenuHint` — A hint for the highlighted item's argument, like a parameter's docs.
- `TriggerMenuInput` — The text the menu filters.
- `TriggerMenuItem` — An option.
- `TriggerMenuItemIcon` — An item's icon.
- `TriggerMenuItems` — The menu's items rendered with its parts: an option per item, groups with their labels, and separators.
- `TriggerMenuList` — The listbox.
- `TriggerMenuSeparator` — A line between groups.
- `TriggerMenuStatus` — How many items match the query, for screen readers.

## Options (`TriggerMenu`)

- `container?`: `Element | DocumentFragment | null | undefined` — Renders the popup into this element instead of in place, like a container inside a shadow root or an iframe.
- `triggers`: `TriggerDefinition<T>[]` — The texts that open the menu, and what each one lists.
- `editor?`: `TextEditorAdapter | undefined` — The editor the menu reads and writes, for editors without a part of their own, like Tiptap.
- `open?`: `boolean | undefined` — Whether the menu is open.
- `onOpenChange?`: `((open: boolean, details: ChangeDetails<TriggerMenuOpenChangeReason> & { trigger: string | null; }) => void) | undefined` — Runs when the menu wants to open or close.
- `onOpenChangeComplete?`: `((open: boolean) => void) | undefined` — Runs once the menu has finished opening or closing, after any animation.
- `onQueryChange?`: `((query: string, details: ChangeDetails<…>` — Runs when the text after the trigger changes.
- `onSelect?`: `((value: T, details: TriggerMenuSelectDetails<T>) => void | Promise<void | Partial<Token>>) | undefined` — Runs when an item, with every required argument, is chosen.
- `pendingAnnouncement?`: `string | undefined` (default `"Loading"`) — What screen readers hear once an `onSelect` Promise has been pending for a second, so a slow action doesn't pass in silence.
- `status?`: `"error" | "loading" | "idle" | undefined` (default `"idle"`) — Whether items that come from outside are loading or failed, for the status and empty parts.
- `autoHighlight?`: `boolean | undefined` (default `true`) — Whether the first match is highlighted so Enter and Tab choose it.
- `onHighlight?`: `((value: T | null, details: ListHighlightDetails) => void) | undefined` — Runs when the highlight moves, with the item's index among the visible items, so a virtualized list can scroll to it.
- `loop?`: `boolean | undefined` (default `true`) — Whether arrow keys wrap from the last item to the first.
- `shortcut?`: `string | undefined` (default `"ctrl+space"`) — Reopens a match dismissed with Escape, with the caret in it.
- `controller?`: `TriggerMenuController` — Opens, closes and inserts from anywhere.
- `dismissible?`: `boolean | undefined` (default `true`) — Whether Escape, an outside press, focus or the window leaving, Android's back gesture and a sheet's swipe can close it.
- `onDismissAttempt?`: `((details: { reason: "outside-press"; event?: MouseEvent | undefined; } | { reason: "escape-key"; event?: KeyboardEven …` — Runs when `dismissible` refused a dismissal made on purpose: Escape, an outside press, back or a swipe.

## Example

```tsx
import { TriggerMenu, TriggerMenuContent, TriggerMenuEmpty, TriggerMenuInput, TriggerMenuItem, TriggerMenuList } from "@ilha/ui-sdk/trigger-menu";
import { command, commandEmpty, commandInput, commandItem, commandList } from "coatx/command";

export function DemoTriggerMenu() {
  return (
    <TriggerMenu triggers={[{ char: "@", items: ["ada", "grace"] }]}>
      <TriggerMenuInput aria-label="Comment" placeholder="Mention someone with @" class={commandInput()} />
      <TriggerMenuContent class={command()}>
        <TriggerMenuList class={commandList()}>
          <TriggerMenuItem value="ada" class={commandItem()}>Ada</TriggerMenuItem>
          <TriggerMenuItem value="grace" class={commandItem()}>Grace</TriggerMenuItem>
        </TriggerMenuList>
        <TriggerMenuEmpty class={commandEmpty()}>Nobody matches.</TriggerMenuEmpty>
      </TriggerMenuContent>
    </TriggerMenu>
  );
}
```

