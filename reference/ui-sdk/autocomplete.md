# autocomplete

> A text field that suggests as you type.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Autocomplete } from "@ilha/ui-sdk/autocomplete";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/combobox` — `combobox()`, `comboboxChips()`, `comboboxChip()`, `comboboxChipRemove()`, `comboboxInput()`, `comboboxContent()`, `comboboxList()`, `comboboxEmpty()`, `comboboxGroup()`, `comboboxLabel()`, `comboboxItem()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Autocomplete` (root) — A text field that suggests as you type.
- `AutocompleteArrow` — An arrow on the popup's edge that points at the field.
- `AutocompleteClear` — A button that empties the field.
- `AutocompleteContent` — The popup that holds the suggestions, positioned against the field.
- `AutocompleteEmpty` — Shown while no suggestion matches.
- `AutocompleteGroup` — A group of items, named by its `AutocompleteGroupLabel`, and hidden while none of its items shows.
- `AutocompleteGroupLabel` — The group's heading, which names the group.
- `AutocompleteInput` — The text field.
- `AutocompleteItem` — A suggestion.
- `AutocompleteItemIcon` — An icon inside a suggestion.
- `AutocompleteItemText` — The suggestion's text, with the part the field's text matched in `<mark>`.
- `AutocompleteItems` — Renders data suggestions.
- `AutocompleteLabel` — A visible label for the field.
- `AutocompleteList` — The listbox.
- `AutocompleteSeparator` — A line between items or groups, hidden from screen readers.
- `AutocompleteStatus` — A polite live region for loading and result counts.
- `AutocompleteTrigger` — A button that opens and closes the suggestions, out of the tab order.

## Options (`Autocomplete`)

- `container?`: `Element | DocumentFragment | null | undefined` — Renders the popup into this element instead of in place, like a container inside a shadow root or an iframe.
- `value?`: `string | undefined` — The text.
- `defaultValue?`: `string | undefined` — The text at first, when uncontrolled.
- `onValueChange?`: `((value: string, details: AutocompleteValueChangeDetails) => void) | undefined` — Runs when the text wants to change: typing, choosing a suggestion, a Clear part, a form reset or a controller.
- `open?`: `boolean | undefined` — Whether the suggestions are open.
- `defaultOpen?`: `boolean | undefined` (default `false`) — Whether the suggestions start open, when uncontrolled.
- `onOpenChange?`: `((open: boolean, details: ChangeDetails<AutocompleteOpenChangeReason>) => void) | undefined` — Runs when the suggestions want to open or close.
- `onOpenChangeComplete?`: `((open: boolean) => void) | undefined` — Runs once the suggestions have finished opening or closing, after any animation.
- `onSubmit?`: `((value: string, details: AutocompleteSubmitDetails) => void) | undefined` — Runs with the text when Enter is pressed with no suggestion highlighted, or after choosing one with `submitOnSelect`.
- `items?`: `ListData<string> | undefined` — The suggestions as data.
- `emptyItems?`: `ListData<string> | undefined` — Suggestions shown instead of `items` while the field is empty, like recent searches, with `openOnFocus`.
- `filter?`: `SearchFilter<string> | undefined` (default `"contains"`) — How typing narrows the suggestions: `"contains"`, `"startsWith"`, `"fuzzy"`, a function of the item and the text, or `false` to keep every one, for results a server already filtered.
- `inlineComplete?`: `boolean | undefined` (default `false`) — Whether typing completes the text with the first suggestion that starts with it, with the rest selected after the caret: ArrowRight or End accepts it, Backspace and Escape take it back out, and arrow keys fill in the suggestion they highlight.
- `autoHighlight?`: `boolean | undefined` (default `false`) — Whether the first suggestion is highlighted while typing, so Enter chooses it.
- `openOnFocus?`: `boolean | undefined` (default `false`) — Whether the suggestions open when the field gets focus, like recent searches, even before anything is typed.
- `submitOnSelect?`: `boolean | undefined` (default `false`) — Whether choosing a suggestion submits, like a search box: `onSubmit` runs, then the form submits.
- `status?`: `"error" | "loading" | "idle" | undefined` (default `"idle"`) — Whether results are loading or failed, for the empty and status parts.
- `onHighlight?`: `((value: string | null, details: ListHighlightDetails) => void) | undefined` — Runs when the highlight moves, with the suggestion's index among the visible ones, so a virtualized list can scroll to it.
- `onLoadMore?`: `(() => void) | undefined` — Runs when the highlight or scrolling reaches the last suggestion, so the next page can load, like `createAsyncOptions`'s `loadMore`.
- `announcement?`: `((change: ListAnnouncement) => string | null | undefined) | undefined` (default `"3 results", "No results" or "Loading"`) — What screen readers hear after typing pauses, when no `AutocompleteStatus` is rendered.
- `loop?`: `boolean | undefined` (default `true`) — Whether arrow keys wrap from the last suggestion to the first.
- `modal?`: `boolean | "pointer" | undefined` (default `false, or true while it presents as a sheet`) — `false`: the page stays usable while the suggestions are open.
- `presentation?`: `PresentationSetting<"popover"> | undefined` (default `"popover"`) — How the suggestions present.
- `disabled?`: `boolean | undefined` — Disables the field like a native input: it can't be focused or changed, and its text isn't submitted.
- `readOnly?`: `boolean | undefined` — Keeps the field focusable and its text submitted, but stops changes.
- `required?`: `boolean | undefined` — Blocks form submission while the field is empty, with the browser's own message.
- `name?`: `string | undefined` — The name the text submits under.
- `form?`: `string | undefined` — The id of a form to belong to, when the field isn't inside that form.
- `controller?`: `AutocompleteController` — Opens, closes, reads and sets the autocomplete from anywhere.
- `dismissible?`: `boolean | undefined` (default `true`) — Whether Escape, an outside press, focus or the window leaving, Android's back gesture and a sheet's swipe can close it.
- `onDismissAttempt?`: `((details: { reason: "outside-press"; event?: MouseEvent | undefined; } | { reason: "escape-key"; event?: KeyboardEven …` — Runs when `dismissible` refused a dismissal made on purpose: Escape, an outside press, back or a swipe.

## Example

```tsx
import { Autocomplete, AutocompleteContent, AutocompleteEmpty, AutocompleteInput, AutocompleteItem, AutocompleteList } from "@ilha/ui-sdk/autocomplete";
import { comboboxContent, comboboxEmpty, comboboxInput, comboboxItem, comboboxList } from "coatx/combobox";

export function DemoAutocomplete() {
  return (
    <Autocomplete>
      <AutocompleteInput aria-label="City" placeholder="Type a city" class={comboboxInput()} />
      <AutocompleteContent class={comboboxContent()}>
        <AutocompleteList class={comboboxList()}>
          <AutocompleteItem value="lisbon" class={comboboxItem()}>Lisbon</AutocompleteItem>
          <AutocompleteItem value="porto" class={comboboxItem()}>Porto</AutocompleteItem>
        </AutocompleteList>
        <AutocompleteEmpty class={comboboxEmpty()}>No cities match.</AutocompleteEmpty>
      </AutocompleteContent>
    </Autocomplete>
  );
}
```

