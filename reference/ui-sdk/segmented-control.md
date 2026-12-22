# segmented-control

> One value picked from segments in a row.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { SegmentedControl } from "@ilha/ui-sdk/segmented-control";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/segmented-control` — `segmentedControl()`, `segmentedControlItem()`, `segmentedControlIndicator()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `SegmentedControl` (root) — One value picked from segments in a row.
- `SegmentedControlIndicator` — The marker behind the checked segment.
- `SegmentedControlItem` — One segment: a radio and the hidden input that submits the value.

## Options (`SegmentedControl`)

- `value?`: `T | null | undefined` — The checked item's value.
- `defaultValue?`: `T | null | undefined` — The item checked at first, when uncontrolled.
- `onValueChange?`: `((value: T | null, details: ChangeDetails<SegmentedControlValueChangeReason>) => void) | undefined` — Runs when a user or a form reset wants to change the value.
- `disabled?`: `boolean | undefined` — Disables every item: they can't be focused or changed, and the value isn't submitted.
- `readOnly?`: `boolean | undefined` — Keeps the items focusable and the value submitted, but stops changes.
- `required?`: `boolean | undefined` — Blocks form submission until an item is checked, with the browser's own message.
- `name?`: `string | undefined` — The name the value submits under.
- `form?`: `string | undefined` — The id of a form to belong to, when the segmented control isn't inside that form.
- `loop?`: `boolean | undefined` (default `true`) — Whether arrow keys wrap from the last item to the first.
- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`) — Which way the items run, for styling and for screen readers.
- `controller?`: `SegmentedControlController` — Checks items from anywhere.

## State (`SegmentedControlState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `value`: `string | null` — The checked item's value.
- `disabled`: `boolean` — Whether the segmented control is disabled, by itself or by a `<fieldset>`.
- `readOnly`: `boolean` — Whether it's read-only: arrow keys still move focus, but nothing changes the checked item.
- `required`: `boolean` — Whether a form won't submit until an item is checked.
- `orientation`: `SegmentedControlOrientation` — Which way the items run.

## Example

```tsx
import { SegmentedControl, SegmentedControlItem } from "@ilha/ui-sdk/segmented-control";
import { segmentedControl, segmentedControlItem } from "coatx/segmented-control";

export function DemoSegmentedControl() {
  return (
    <SegmentedControl defaultValue="light" aria-label="Theme">
      {(["light", "dark"] as const).map((value) => (
        <SegmentedControlItem
          key={value}
          value={value}
          class={segmentedControlItem()}
        >
          {value}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  );
}
```

