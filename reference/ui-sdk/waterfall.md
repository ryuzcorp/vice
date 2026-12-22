# waterfall

> Spans in rows, like a trace's waterfall.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Waterfall } from "@ilha/ui-sdk/waterfall";`

Import any other part you render by name from the same module.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Waterfall` (root) — Spans in rows, like a trace's waterfall.
- `WaterfallAxis` — The time ruler above the rows.
- `WaterfallBar` — The bar that spans the row's time.
- `WaterfallCell` — One cell of the row's grid.
- `WaterfallColumnHeader` — One column's heading.
- `WaterfallHeaderRow` — The row of column headings, with one `WaterfallColumnHeader` per column.
- `WaterfallIndicator` — Whether a row is open: a chevron that turns.
- `WaterfallMark` — A flag on the axis, like a crashed request's error.
- `WaterfallRow` — One span, expandable when it has children.
- `WaterfallRowHeader` — What a row shows besides its bar: its indicator and label.
- `WaterfallTick` — One mark on the axis.

## Options (`Waterfall`)

- `items`: `WaterfallData` — The spans, each with a `value`, a `label`, a `start`, a `duration` and the spans it started as `children`.
- `range?`: `[number, number] | undefined` (default `From the earliest start to the latest end`) — The stretch of time the axis shows, as `[start, end]` in milliseconds.
- `value?`: `string | null | undefined` — The selected span's value.
- `defaultValue?`: `string | null | undefined` — The span selected at first, when uncontrolled.
- `onValueChange?`: `((value: string | null, details: ChangeDetails<WaterfallValueChangeReason>) => void) | undefined` — Runs when the selection wants to change.
- `expanded?`: `string[] | undefined` — The expanded spans' values.
- `defaultExpanded?`: `string[] | undefined` — The spans expanded at first, when uncontrolled.
- `onExpandedChange?`: `((expanded: string[], details: ChangeDetails<WaterfallExpandedChangeReason>) => void) | undefined` — Runs when spans want to expand or collapse.
- `onHighlight?`: `((value: string, details: ListHighlightDetails) => void) | undefined` — Runs when the keyboard moves focus to a row, with its place among the rows that show, from 0.
- `format?`: `NumberFormatOptions | (value: number) => string | undefined` (default `Milliseconds, seconds or minutes, whichever reads best`) — How times read on the axis and to screen readers: `Intl.NumberFormat` options for a number of milliseconds, or a function of it.
- `locale?`: `string | undefined` — The locale times are formatted in.
- `getBarLabel?`: `((item: WaterfallDataItem, details: WaterfallBarLabelDetails) => string) | undefined` (default `"Starts at 120 ms, lasts 340 ms"`) — What screen readers hear for a span's bar.
- `controller?`: `WaterfallController` — Drives the waterfall from anywhere.

## State (`WaterfallState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `range`: `[number, number]` — The stretch of time the axis shows, as `[start, end]` in milliseconds.

## Example

```tsx
import { Waterfall, WaterfallBar, WaterfallRow, WaterfallRowHeader } from "@ilha/ui-sdk/waterfall";

export function DemoWaterfall() {
  return (
    <Waterfall
      items={[
        { value: "a", label: "Request", start: 0, duration: 120 },
        { value: "b", label: "Query", start: 20, duration: 70 },
      ]}
    >
      <WaterfallRow value="a">
        <WaterfallRowHeader>Request</WaterfallRowHeader>
        <WaterfallBar />
      </WaterfallRow>
      <WaterfallRow value="b">
        <WaterfallRowHeader>Query</WaterfallRowHeader>
        <WaterfallBar />
      </WaterfallRow>
    </Waterfall>
  );
}
```

