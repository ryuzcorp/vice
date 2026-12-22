# combobox

> A text input that filters a list as you type.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Combobox } from "@ilha/ui-sdk/combobox";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/combobox` — `combobox()`, `comboboxChips()`, `comboboxChip()`, `comboboxChipRemove()`, `comboboxInput()`, `comboboxContent()`, `comboboxList()`, `comboboxEmpty()`, `comboboxGroup()`, `comboboxLabel()`, `comboboxItem()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Combobox` (root) — A text input that filters a list as you type.
- `ComboboxArrow` — An arrow on the popup's edge that points at the input.
- `ComboboxChip` — One selected value.
- `ComboboxChipRemove` — A button inside a chip that removes its value.
- `ComboboxChips` — The selected values as chips, around the input.
- `ComboboxChipsOverflow` — How many chips don't fit on the chips' line, once some collapse.
- `ComboboxClear` — A button that empties the input and selects nothing.
- `ComboboxContent` — The popup that holds the list, positioned against the input.
- `ComboboxCreate` — An option that creates an item from the input's text.
- `ComboboxEmpty` — Shown while no item matches.
- `ComboboxGroup` — A group of items, named by its `ComboboxGroupLabel`, and hidden while none of its items shows.
- `ComboboxGroupLabel` — The group's heading, which names the group.
- `ComboboxInput` — The text input that filters the list and holds the chosen item's label.
- `ComboboxItem` — An option.
- `ComboboxItemIcon` — An icon inside an item.
- `ComboboxItemIndicator` — The check inside a selected item.
- `ComboboxItemText` — The item's text, with the part the input's text matched in `<mark>`.
- `ComboboxItems` — Renders data items.
- `ComboboxLabel` — A visible label for the input.
- `ComboboxList` — The listbox.
- `ComboboxSelectAll` — An option that selects every item that matches, with `multiple`: in its group inside a `ComboboxGroup`, or in the whole list.
- `ComboboxSeparator` — A line between items or groups, hidden from screen readers.
- `ComboboxStatus` — A polite live region for loading and result counts.
- `ComboboxTrigger` — A button that opens and closes the list, out of the tab order.
- `ComboboxValue` — The selected value, as a function of its state, like one chip per value.
- `ComboboxValueIcon` — The selected item's icon, copied from its `ComboboxItemIcon`, like next to the input.

## Options (`Combobox`)

- `container?`: `Element | DocumentFragment | null | undefined` — Renders the popup into this element instead of in place, like a container inside a shadow root or an iframe.
- `query?`: `string | undefined` — The input's text, which filters the list.
- `defaultQuery?`: `string | undefined` — The input's text at first, when uncontrolled.
- `onQueryChange?`: `((query: string, details: TextChangeDetails<ComboboxQueryChangeReason>) => void) | undefined` — Runs when the input's text wants to change: typing, choosing an item, or closing with text that wasn't chosen.
- `open?`: `boolean | undefined` — Whether the list is open.
- `defaultOpen?`: `boolean | undefined` (default `false`) — Whether the list starts open, when uncontrolled.
- `onOpenChange?`: `((open: boolean, details: ChangeDetails<ComboboxOpenChangeReason>) => void) | undefined` — Runs when the list wants to open or close.
- `onOpenChangeComplete?`: `((open: boolean) => void) | undefined` — Runs once the list has finished opening or closing, after any animation.
- `maxSelected?`: `number | undefined` — With `multiple`, how many items can be selected.
- `items?`: `ListData<T> | undefined` — The items as data.
- `emptyItems?`: `ListData<T> | undefined` — Items shown instead of `items` while the input is empty, like recent choices or suggestions.
- `filter?`: `ListFilter<T> | undefined` (default `"contains"`) — How typing narrows the list: `"contains"`, `"startsWith"`, a function of the item and the text, whose numeric result also sorts data items, or `false` to keep every item, for results a server already filtered.
- `itemToValue?`: `((value: T) => string) | undefined` — The string an item's value submits as and is identified by, for object values.
- `itemToLabel?`: `((value: T) => string) | undefined` — The text a value shows, for values whose item isn't rendered, like async results.
- `isItemEqualToValue?`: `((itemValue: T, value: T) => boolean) | undefined` — Whether an item's value is the selected value, for object values that aren't the same object.
- `autoHighlight?`: `boolean | "selected" | "always" | undefined` (default `false`) — Whether the first matching item is highlighted while typing, so Enter chooses it.
- `keepQuery?`: `boolean | undefined` (default `false`) — With `multiple`, whether the input keeps its text after an item is chosen.
- `pendingAnnouncement?`: `string | undefined` (default `"Loading"`) — What screen readers hear once the Create part's `onCreate` has been pending for a second, so a slow action doesn't pass in silence.
- `allowCustomValue?`: `boolean | undefined` (default `false`) — Whether text that matches no item becomes the value, when Enter is pressed with nothing highlighted, or, without `multiple`, when the list closes.
- `status?`: `"error" | "loading" | "idle" | undefined` (default `"idle"`) — Whether results are loading or failed, for the status and empty parts.
- `onHighlight?`: `((value: T | null, details: ListHighlightDetails) => void) | undefined` — Runs when the highlight moves, with the item's index among the visible items, so a virtualized list can scroll to it.
- `onLoadMore?`: `(() => void) | undefined` — Runs when the highlight or scrolling reaches the last item, so the next page can load, like `createAsyncOptions`'s `loadMore`.
- `announcement?`: `((change: ListAnnouncement) => string | null | undefined) | undefined` (default `"3 results", "No results", "Loading", or "France removed"`) — What screen readers hear after typing pauses, when no `ComboboxStatus` is rendered, and when a chip is removed.
- `loop?`: `boolean | undefined` (default `true`) — Whether arrow keys wrap from the last item to the first.
- `modal?`: `boolean | "pointer" | undefined` (default `false, or true while it presents as a sheet`) — `false`: the page stays usable while the list is open.
- `presentation?`: `PresentationSetting<"popover"> | undefined` (default `"popover"`) — How the list presents.
- `disabled?`: `boolean | undefined` — Disables the combobox like a native input: it can't be focused or changed, and the value isn't submitted.
- `readOnly?`: `boolean | undefined` — Keeps the combobox focusable and its value submitted, but stops changes.
- `required?`: `boolean | undefined` — Blocks form submission until a value is selected, with the browser's own message.
- `name?`: `string | undefined` — The name the value submits under.
- `form?`: `string | undefined` — The id of a form to belong to, when the combobox isn't inside that form.
- `controller?`: `ComboboxController` — Opens, closes, reads and sets the combobox from anywhere.
- `dismissible?`: `boolean | undefined` (default `true`) — Whether Escape, an outside press, focus or the window leaving, Android's back gesture and a sheet's swipe can close it.
- `onDismissAttempt?`: `((details: { reason: "outside-press"; event?: MouseEvent | undefined; } | { reason: "escape-key"; event?: KeyboardEven …` — Runs when `dismissible` refused a dismissal made on purpose: Escape, an outside press, back or a swipe.
- `multiple`: `boolean | undefined` (default `false`) — Whether several items can be selected.
- `value?`: `T | T[] | ItemsOf<T> | null | undefined` — The selected values.
- `defaultValue?`: `T | T[] | ItemsOf<T> | null | undefined` — The values selected at first, when uncontrolled.
- `onValueChange?`: `((value: T[], details: ChangeDetails<…>` — Runs when a user, a form reset or a controller wants to change the value.

## Example

```tsx
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@ilha/ui-sdk/combobox";
import { comboboxContent, comboboxEmpty, comboboxInput, comboboxItem, comboboxList } from "coatx/combobox";

export function DemoCombobox() {
  return (
    <Combobox multiple={false}>
      <ComboboxInput aria-label="Fruit" placeholder="Pick a fruit" class={comboboxInput()} />
      <ComboboxContent class={comboboxContent()}>
        <ComboboxList class={comboboxList()}>
          <ComboboxItem value="apple" class={comboboxItem()}>Apple</ComboboxItem>
          <ComboboxItem value="banana" class={comboboxItem()}>Banana</ComboboxItem>
        </ComboboxList>
        <ComboboxEmpty class={comboboxEmpty()}>No fruit matches.</ComboboxEmpty>
      </ComboboxContent>
    </Combobox>
  );
}
```

