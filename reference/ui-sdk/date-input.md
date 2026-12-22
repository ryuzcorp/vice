# date-input

> The root: a group of segments the locale orders, like month, day and year, and the hidden input the ISO value submits with.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { DateInput } from "@ilha/ui-sdk/date-input";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/input` — `input()`, `inputGroup()`, `inputAddon()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `DateInput` (root) — The root: a group of segments the locale orders, like month, day and year, and the hidden input the ISO value submits with.
- `DateInputSegment` — A segment, like the month: an input arrow keys step and digits fill, named by its unit.

## Options (`DateInput`)

- `value?`: `string | null | undefined` — The value: an ISO date like `"2026-11-02"`, with a time granularity a date and time like `"2026-11-02T14:30"`, or `null`.
- `defaultValue?`: `string | null | undefined` — The value it starts with, when uncontrolled, and goes back to when its form resets.
- `onValueChange?`: `((value: string | null, details: ChangeDetails<DateInputValueChangeReason>) => void) | undefined` — Runs when the value wants to change: once every segment holds something, and again with `null` when one is emptied.
- `granularity?`: `"day" | "hour" | "minute" | "second" | undefined` (default `"day"`) — The smallest unit it shows.
- `hourCycle?`: `12 | 24 | undefined` — A 12 or 24 hour clock for the time.
- `min?`: `string | undefined` — The earliest value, as an ISO date or date and time.
- `max?`: `string | undefined` — The latest value.
- `unavailable?`: `string | { from: string; to: string; } | { weekday: readonly number[]; } | { before: string; } | { after: string; } |  …` — Dates that can't be chosen, as in Calendar: ISO dates, `{ from, to }` ranges, weekdays or a function.
- `locale?`: `string | undefined` — The language whose order, separators and clock it shows.
- `disabled?`: `boolean | undefined` — Whether it can't be used.
- `readOnly?`: `boolean | undefined` — Whether the value can be seen but not changed.
- `required?`: `boolean | undefined` — Whether a value must be entered before its form submits.
- `name?`: `string | undefined` — The name the value submits under.
- `form?`: `string | undefined` — The id of the form it belongs to, when it isn't inside it.
- `controller?`: `DateInputController` — Drives it from anywhere.

## State (`DateInputState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `value`: `string | null` — The value, or `null` while empty or partly filled.
- `segments`: `DateInputSegmentData[]` — The segments in the order the locale shows them, with the text between them.
- `disabled`: `boolean` — Whether it can't be used, by itself or by a `<fieldset>`.
- `readOnly`: `boolean` — Whether the value can be seen but not changed.
- `invalid`: `boolean` — Whether the value is before `min`, after `max` or an unavailable date.

## Example

```tsx
import { DateInput } from "@ilha/ui-sdk/date-input";
import { input } from "coatx/input";

export function DemoDateInput() {
  return <DateInput name="birthday" aria-label="Birthday" class={input()} />;
}
```

