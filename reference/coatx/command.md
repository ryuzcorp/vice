# command

> Searchable command palette and combobox surface with groups, items, and shortcuts.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { command, commandDialogContent, commandDialogRoot, commandInputWrapper, commandInput, commandList, commandEmpty, commandGroup, commandGroupHeading, commandItem, commandSeparator, commandShortcut } from "coatx/command";`

## Recipes

- `commandStyles` — Compiled StyleX style map
- `command()` — Command surface container
- `commandDialogContent()` — commandDialogContent recipe.
- `commandDialogRoot()` — commandDialogRoot recipe.
- `commandInputWrapper()` — Top search bar with bottom border
- `commandInput()` — Borderless search input
- `commandList()` — Scrollable results list
- `commandEmpty()` — Empty state copy
- `commandGroup()` — Grouped commands wrapper
- `commandGroupHeading()` — Group label
- `commandItem()` — Command option row
- `commandSeparator()` — Group divider
- `commandShortcut()` — Right-aligned shortcut hint

## Options (`commandItem`)

- `highlighted?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `selected?`: `boolean | undefined` — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import { Command, CommandInput, CommandItem, CommandList } from "@ilha/ui-sdk/command";
import {
  command,
  commandInput,
  commandInputWrapper,
  commandItem,
  commandList,
} from "coatx/command";

export const Palette = () => (
  <Command class={command()}>
    <div class={commandInputWrapper()}>
      <CommandInput aria-label="Search" placeholder="Run a command..." class={commandInput()} />
    </div>
    <CommandList class={commandList()}>
      <CommandItem value="theme" class={commandItem()}>
        Toggle theme
      </CommandItem>
    </CommandList>
  </Command>
);
```


Also exported: `commandStyles` — compiled StyleX maps for direct composition.
