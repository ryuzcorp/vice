# listbox

> An always-visible list to choose one option from, or several.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Listbox } from "@ilha/ui-sdk/listbox";`

Import any other part you render by name from the same module.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Listbox` (root) — An always-visible list to choose one option from, or several.
- `ListboxGroup` — A group of items, named by its `ListboxGroupLabel`.
- `ListboxGroupLabel` — The group's heading, which names the group.
- `ListboxItem` — An option.
- `ListboxItemIcon` — An icon inside an item.
- `ListboxItemIndicator` — The check inside a selected item.
- `ListboxItems` — Renders data items.
- `ListboxSeparator` — A line between items or groups, hidden from screen readers.

## Options (`Listbox`)

- `activation?`: `"automatic" | "manual" | undefined` (default `"automatic", or "manual" with `multiple``) — Whether the selection follows focus.
- `deselectable?`: `boolean | undefined` (default `false`) — Whether pressing the selected item of a single listbox unselects it, so nothing is selected.
- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"vertical"`) — Which arrow keys move between items.
- `loop?`: `boolean | undefined` (default `true`) — Whether arrow keys wrap from the last item to the first.
- `virtualFocus?`: `boolean | undefined` (default `false`) — Keeps focus on the list itself, which points at the highlighted option with `aria-activedescendant`, instead of moving focus onto the options.
- `keepInView?`: `boolean | undefined` (default `true`) — Whether the list scrolls the option keys move to into view, and the selected option when it first shows.
- `items?`: `ListData<T> | undefined` — The items as data.
- `itemToValue?`: `((value: T) => string) | undefined` — The string an item's value submits as and is identified by, for object values.
- `isItemEqualToValue?`: `((itemValue: T, value: T) => boolean) | undefined` — Whether an item's value is the selected value, for object values that aren't the same object.
- `onHighlight?`: `((value: T | null, details: ListHighlightDetails) => void) | undefined` — Runs when focus moves to another item, with its index among the items, so a virtualized list can scroll to it.
- `disabled?`: `boolean | undefined` — Disables the listbox like a native control: its items can't be focused or chosen, and the value isn't submitted.
- `readOnly?`: `boolean | undefined` — Keeps the listbox focusable and its value submitted, but stops changes.
- `required?`: `boolean | undefined` — Blocks form submission until a value is selected, with the browser's own message.
- `name?`: `string | undefined` — The name the value submits under.
- `form?`: `string | undefined` — The id of a form to belong to, when the listbox isn't inside that form.
- `controller?`: `ListboxController` — Reads and sets the listbox from anywhere.
- `multiple`: `boolean | undefined` (default `false`) — Whether several items can be selected.
- `value?`: `T | T[] | ItemsOf<T> | null | undefined` — The selected values.
- `defaultValue?`: `T | T[] | ItemsOf<T> | null | undefined` — The values selected at first, when uncontrolled.
- `onValueChange?`: `((value: T[], details: ChangeDetails<…>` — Runs when a user, a form reset or a controller wants to change the value.

## State (`ListboxState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `multiple`: `boolean | undefined` — Whether several items can be selected.
- `orientation`: `"horizontal" | "vertical"` — Which arrow keys move between items.
- `disabled`: `boolean` — Whether the listbox is disabled, by itself, a Field or a `<fieldset>`.
- `readOnly`: `boolean` — Whether the listbox keeps its value but refuses changes, from its `readOnly` option.
- `required`: `boolean` — Whether a value is required.
- `items`: `ListData<unknown>` — The data items, for rendering a virtualized list yourself.

## Example

```tsx
import { Listbox, ListboxItem, ListboxItemIndicator } from "@ilha/ui-sdk/listbox";

export function DemoListbox() {
  return (
    <Listbox multiple={false} defaultValue="a" aria-label="Plan">
      <ListboxItem value="a">
        Hobby <ListboxItemIndicator>✓</ListboxItemIndicator>
      </ListboxItem>
      <ListboxItem value="b">
        Pro <ListboxItemIndicator>✓</ListboxItemIndicator>
      </ListboxItem>
    </Listbox>
  );
}
```

