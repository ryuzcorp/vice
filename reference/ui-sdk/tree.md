# tree

> Items in a hierarchy, expanded and checked from the data or by hand.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Tree } from "@ilha/ui-sdk/tree";`

Import any other part you render by name from the same module.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Tree` (root) — Items in a hierarchy, expanded and checked from the data or by hand.
- `TreeGroup` — An item's children.
- `TreeItem` — An item.
- `TreeItemCheckbox` — Whether the item is checked.
- `TreeItemIndicator` — Whether the item is open: a chevron that turns.
- `TreeItemLabel` — What the item shows, and what typeahead matches.
- `TreeItems` — 

## Options (`Tree`)

- `items?`: `TreeItemData[] | undefined` — The items as data: each a `value`, a `label` and, for a branch, `children`.
- `paths?`: `readonly string[] | undefined` — Items from file paths, like `["src/index.ts", "README.md"]`: each folder becomes a branch, folders first.
- `mode?`: `Mode | undefined` (default `"single"`) — How many items can be selected.
- `value?`: `TreeValue<Mode> | undefined` — The selected value.
- `defaultValue?`: `TreeValue<Mode> | undefined` — The value selected at first, when uncontrolled.
- `onValueChange?`: `((value: TreeValue<Mode>, details: ChangeDetails<TreeValueChangeReason>) => void) | undefined` — Runs when the selection wants to change.
- `activation?`: `"automatic" | "manual" | undefined` (default `"manual"`) — Whether moving focus with the keyboard selects, with one item selectable: `"automatic"` selects the focused item, `"manual"` waits for Enter, Space or a press.
- `expanded?`: `string[] | undefined` — The expanded branches' values.
- `defaultExpanded?`: `string[] | undefined` — The branches expanded at first, when uncontrolled.
- `onExpandedChange?`: `((expanded: string[], details: ChangeDetails<TreeExpandedChangeReason>) => void) | undefined` — Runs when branches want to expand or collapse.
- `expandOnPress?`: `boolean | undefined` (default `true`) — Whether pressing a branch's row expands or collapses it.
- `checkable?`: `boolean | undefined` (default `false`) — Gives every item a tri-state checkbox, kept apart from the selection.
- `checked?`: `string[] | undefined` — The checked items' values, as `checkStrategy` reports them.
- `defaultChecked?`: `string[] | undefined` — The items checked at first, when uncontrolled.
- `onCheckedChange?`: `((checked: string[], details: ChangeDetails<TreeCheckedChangeReason>) => void) | undefined` — Runs when checkboxes want to change.
- `checkStrategy?`: `"leaf" | "trunk" | "branch" | "independent" | undefined` (default `"leaf"`) — Which items the checked value lists: `"leaf"` the checked leaves, `"trunk"` the outermost fully checked items, `"branch"` every fully checked item, and `"independent"` each item on its own, with no cascading.
- `onAction?`: `((value: string, details: TreeActionDetails) => unknown) | undefined` — Runs when an item is pressed or Enter is pressed on it, apart from selecting it, like opening a file.
- `pendingAnnouncement?`: `string | undefined` (default `"Loading"`) — What screen readers hear once an item's action has been pending for a second, so a slow action doesn't pass in silence.
- `loadChildren?`: `((value: string, details: { signal: AbortSignal; }) => void | Promise<unknown>) | undefined` — Loads a branch's children the first time it expands while it has none.
- `current?`: `string | null | undefined` — The value of the item for the current page.
- `onHighlight?`: `((value: string, details: ListHighlightDetails) => void) | undefined` — Runs when the keyboard moves focus to an item, with its row among the items that show, from 0.
- `disabled?`: `boolean | undefined` (default `false`) — Disables every item.
- `focusableWhenDisabled?`: `boolean | undefined` (default `true`) — Whether disabled items take focus, so a screen reader still finds them.
- `keepMounted?`: `boolean | undefined` (default `false`) — Whether collapsed branches keep their groups in the page, hidden.
- `hiddenUntilFound?`: `boolean | undefined` (default `false`) — Keeps collapsed groups in the page as `hidden="until-found"`, so the browser's find in page can match their text and expand them.
- `announcement?`: `((change: TreeAnnouncement) => string | null | undefined) | undefined` (default `"Expanded", "Collapsed", "Loading", or "Couldn't load src."`) — What screen readers hear when a branch expands, collapses, starts loading or fails to load.
- `controller?`: `TreeController` — Drives the tree from anywhere.

## State (`TreeState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `mode`: `TreeMode` — How many items can be selected.
- `checkable`: `boolean` — Whether items have checkboxes.
- `disabled`: `boolean` — Whether the whole tree is disabled, by its `disabled` option or a disabled fieldset around it.

## Example

```tsx
import { Tree, TreeGroup, TreeItem, TreeItemLabel } from "@ilha/ui-sdk/tree";

export function DemoTree() {
  return (
    <Tree defaultExpanded={["src"]} aria-label="Files">
      <TreeItem value="src">
        <TreeItemLabel>src</TreeItemLabel>
        <TreeGroup>
          <TreeItem value="src/index.ts">
            <TreeItemLabel>index.ts</TreeItemLabel>
          </TreeItem>
        </TreeGroup>
      </TreeItem>
    </Tree>
  );
}
```

