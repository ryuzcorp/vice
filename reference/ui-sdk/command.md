# command

> A search field over an always-open list of commands.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Command } from "@ilha/ui-sdk/command";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/command` — `command()`, `commandDialogContent()`, `commandDialogRoot()`, `commandInputWrapper()`, `commandInput()`, `commandList()`, `commandEmpty()`, `commandGroup()`, `commandGroupHeading()`, `commandItem()`, `commandSeparator()`, `commandShortcut()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Command` (root) — A search field over an always-open list of commands.
- `CommandEmpty` — Shown while no command matches.
- `CommandGroup` — A group of commands.
- `CommandGroupLabel` — A group's heading, which names it.
- `CommandInput` — The search field.
- `CommandItem` — A command.
- `CommandItemIcon` — An icon inside a command.
- `CommandItemText` — The command's text, with the part the search matched in `<mark>`.
- `CommandItems` — Renders data commands.
- `CommandList` — The listbox.
- `CommandPage` — Commands shown while this page is on top.
- `CommandSeparator` — A line between groups.
- `CommandShortcut` — The keys of a command's shortcut, formatted for the platform.
- `CommandStatus` — A polite live region for loading and result counts.

## Options (`Command`)

- `value?`: `string | null | undefined` — The highlighted command's value.
- `defaultValue?`: `string | null | undefined` — The command highlighted at first, when uncontrolled.
- `onValueChange?`: `((value: string | null, details: CommandValueChangeDetails) => void) | undefined` — Runs when the highlight moves: arrow keys, the pointer, typing, a page change or a controller.
- `query?`: `string | undefined` — The search text, which filters the commands.
- `defaultQuery?`: `string | undefined` — The search text at first, when uncontrolled.
- `onQueryChange?`: `((query: string, details: TextChangeDetails<CommandQueryChangeReason>) => void) | undefined` — Runs when the search text wants to change: typing, opening a page, going back, or a controller.
- `pages?`: `string[] | undefined` — The stack of open pages, from the first page opened to the current one.
- `defaultPages?`: `string[] | undefined` (default `[]`) — The pages open at first, when uncontrolled.
- `onPagesChange?`: `((pages: string[], details: ChangeDetails<CommandPagesChangeReason>) => void) | undefined` — Runs when a page opens or Backspace or Escape goes back.
- `onAction?`: `((value: string, details: CommandActionDetails) => unknown) | undefined` — Runs when a command runs, with its value: Enter, a click, or its shortcut.
- `pendingAnnouncement?`: `string | undefined` (default `"Loading"`) — What screen readers hear once a command has been pending for a second, so a slow action doesn't pass in silence.
- `items?`: `CommandData | undefined` — The commands as data.
- `emptyItems?`: `CommandData | undefined` — Commands shown instead of `items` on the first page while the search is empty, like recent or suggested ones.
- `filter?`: `SearchFilter<string> | undefined` (default `"fuzzy"`) — How typing narrows the list: `"fuzzy"` keeps commands with the text's letters in order, best matches first; `"contains"` and `"startsWith"` match the text itself.
- `autoHighlight?`: `boolean | undefined` (default `true`) — Whether the first command is highlighted while nothing else is, and the best match as the user types, so Enter runs it.
- `loop?`: `boolean | undefined` (default `true`) — Whether arrow keys wrap from the last command to the first.
- `status?`: `"error" | "loading" | "idle" | undefined` (default `"idle"`) — Whether results are loading or failed, for the empty and status parts.
- `onLoadMore?`: `(() => void) | undefined` — Runs when the highlight or scrolling reaches the last command, so the next page can load, like `createAsyncOptions`'s `loadMore`.
- `announcement?`: `((change: ListAnnouncement) => string | null | undefined) | undefined` (default `"3 results", "No results" or "Loading"`) — What screen readers hear after typing pauses, when no `CommandStatus` is rendered.
- `controller?`: `CommandController` — Reads and drives the list from anywhere.

## State (`CommandState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `page`: `string | null` — The current page, or `null` on the first page.
- `loading`: `boolean` — Whether results are loading.

## Example

```tsx
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@ilha/ui-sdk/command";
import { command, commandEmpty, commandInput, commandItem, commandList } from "coatx/command";

export function DemoCommand() {
  return (
    <Command class={command()}>
      <CommandInput placeholder="Type a command" class={commandInput()} />
      <CommandList class={commandList()}>
        <CommandItem value="save" onSelect={() => console.log("save")} class={commandItem()}>Save</CommandItem>
        <CommandItem value="close" onSelect={() => console.log("close")} class={commandItem()}>Close</CommandItem>
      </CommandList>
      <CommandEmpty class={commandEmpty()}>Nothing found.</CommandEmpty>
    </Command>
  );
}
```

