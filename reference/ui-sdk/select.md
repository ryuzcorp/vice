# select

> A value picked from a list.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Select } from "@ilha/ui-sdk/select";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/select` — `selectTrigger()`, `selectContent()`, `selectItem()`, `selectGroup()`, `selectLabel()`, `selectSeparator()`, `selectValue()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Select` (root) — A value picked from a list.
- `SelectArrow` — An arrow on the list's edge that points at its trigger.
- `SelectClear` — A button that empties the value.
- `SelectContent` — The popup that holds the list, positioned against the trigger.
- `SelectEmpty` — What shows when no item matches the search.
- `SelectGroup` — Items under one heading.
- `SelectGroupLabel` — A group's heading.
- `SelectInput` — The search field that filters the list.
- `SelectItem` — An option.
- `SelectItemIcon` — An item's icon, or the value's icon in the trigger.
- `SelectItemIndicator` — The check beside a chosen item.
- `SelectItemText` — An item's text with the query's matches in `<mark>`.
- `SelectItems` — The select's items rendered with its parts: an option per item, groups with their labels, and separators.
- `SelectLabel` — A visible label for the select.
- `SelectList` — The listbox.
- `SelectScrollDownArrow` — Scrolls the list down while the pointer rests on it.
- `SelectScrollUpArrow` — Scrolls the list up while the pointer rests on it.
- `SelectSelectAll` — A checkbox that chooses every item.
- `SelectSeparator` — A line between groups.
- `SelectStatus` — How many items match the search, for screen readers.
- `SelectTrigger` — The button that opens the list, showing the value.
- `SelectValue` — What the trigger shows: the value's label, or the placeholder.
- `SelectValueIcon` — The chosen value's icon, shown in the trigger next to the value.

## Options (`Select`)

- `container?`: `Element | DocumentFragment | null | undefined` — Renders the popup into this element instead of in place, like a container inside a shadow root or an iframe.
- `open?`: `boolean | undefined` — Whether the list is open.
- `defaultOpen?`: `boolean | undefined` (default `false`) — Whether the list starts open, when uncontrolled.
- `onOpenChange?`: `((open: boolean, details: ChangeDetails<SelectOpenChangeReason>) => void) | undefined` — Runs when the list wants to open or close.
- `onOpenChangeComplete?`: `((open: boolean) => void) | undefined` — Runs once the list has finished opening or closing, after any animation.
- `items?`: `ListData<T> | undefined` — The items as data.
- `emptyItems?`: `ListData<T> | undefined` — Items shown instead of `items` while the search field is empty, like recent choices.
- `query?`: `string | undefined` — The text in the search field, which filters the list.
- `defaultQuery?`: `string | undefined` — The search field's text at first, when uncontrolled.
- `onQueryChange?`: `((query: string, details: TextChangeDetails<SelectQueryChangeReason>) => void) | undefined` — Runs when the search field's text wants to change: typing, or closing the list, which empties it.
- `filter?`: `ListFilter<T> | undefined` (default `"contains"`) — How a `SelectInput` narrows the list: `"contains"`, `"startsWith"`, a function of the item and the text, whose numeric result also sorts data items, or `false` to keep every item, for results a server already filtered.
- `status?`: `"error" | "loading" | "idle" | undefined` (default `"idle"`) — Whether results are loading or failed, for the status and empty parts.
- `onLoadMore?`: `(() => void) | undefined` — Runs when the highlight or scrolling reaches the last item, so the next page can load, like `createAsyncOptions`'s `loadMore`.
- `announcement?`: `((change: ListAnnouncement) => string | null | undefined) | undefined` (default `"3 results", "No results" or "Loading"`) — What screen readers hear after typing pauses in the search field, when no `SelectStatus` is rendered.
- `placeholder?`: `string | undefined` — What the value shows while nothing is selected.
- `itemToValue?`: `((value: T) => string) | undefined` — The string an item's value submits as and is identified by, for object values.
- `itemToLabel?`: `((value: T) => string) | undefined` — The text a value shows in the trigger, for values whose item isn't rendered, like async results.
- `isItemEqualToValue?`: `((itemValue: T, value: T) => boolean) | undefined` — Whether an item's value is the selected value, for object values that aren't the same object.
- `onHighlight?`: `((value: T | null, details: ListHighlightDetails) => void) | undefined` — Runs when the highlight moves, with the item's index among the visible items, so a virtualized list can scroll to it.
- `loop?`: `boolean | undefined` (default `true`) — Whether arrow keys wrap from the last item to the first.
- `virtualFocus?`: `boolean | undefined` (default `false`) — Keeps focus on the trigger while the list is open, as on a native select: arrow keys, Home, End and typing move the highlight, and the trigger points at the highlighted item with `aria-activedescendant`.
- `modal?`: `boolean | "pointer" | undefined` (default `"pointer", or true while it presents as a sheet`) — `"pointer"`: an outside press only closes the list.
- `presentation?`: `PresentationSetting<"popover"> | undefined` (default `"popover"`) — How the list presents.
- `disabled?`: `boolean | undefined` — Disables the select like a native one: it can't be focused or changed, and the value isn't submitted.
- `readOnly?`: `boolean | undefined` — Keeps the select focusable and its value submitted, but stops changes.
- `required?`: `boolean | undefined` — Blocks form submission until a value is selected, with the browser's own message.
- `name?`: `string | undefined` — The name the value submits under.
- `form?`: `string | undefined` — The id of a form to belong to, when the select isn't inside that form.
- `autoComplete?`: `string | undefined` — A hint for the browser's autofill, like `"country"`.
- `controller?`: `SelectController` — Opens, closes, reads and sets the select from anywhere.
- `dismissible?`: `boolean | undefined` (default `true`) — Whether Escape, an outside press, focus or the window leaving, Android's back gesture and a sheet's swipe can close it.
- `onDismissAttempt?`: `((details: { reason: "outside-press"; event?: MouseEvent | undefined; } | { reason: "escape-key"; event?: KeyboardEven …` — Runs when `dismissible` refused a dismissal made on purpose: Escape, an outside press, back or a swipe.
- `multiple`: `boolean | undefined` (default `false`) — Whether several items can be selected.
- `value?`: `T | T[] | ItemsOf<T> | null | undefined` — The selected values.
- `defaultValue?`: `T | T[] | ItemsOf<T> | null | undefined` — The values selected at first, when uncontrolled.
- `onValueChange?`: `((value: T[], details: ChangeDetails<…>` — Runs when a user, a form reset or a controller wants to change the value.

## Example

```tsx
import { Select, SelectContent, SelectItem, SelectList, SelectTrigger, SelectValue } from "@ilha/ui-sdk/select";
import { selectContent, selectItem, selectTrigger, selectValue } from "coatx/select";

export function DemoSelect() {
  return (
    <Select multiple={false} defaultValue="apple">
      <SelectTrigger aria-label="Fruit" class={selectTrigger()}>
        <SelectValue class={selectValue()} />
      </SelectTrigger>
      <SelectContent class={selectContent()}>
        <SelectList>
          <SelectItem value="apple" class={selectItem()}>Apple</SelectItem>
          <SelectItem value="banana" class={selectItem()}>Banana</SelectItem>
        </SelectList>
      </SelectContent>
    </Select>
  );
}
```

