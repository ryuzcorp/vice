# time-input

> A time of day typed segment by segment, submitted as an ISO string under `name`.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { TimeInput } from "@ilha/ui-sdk/time-input";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/input` — `input()`, `inputGroup()`, `inputAddon()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `TimeInput` (root) — A time of day typed segment by segment, submitted as an ISO string under `name`.
- `TimeInputSegment` — One time segment: hour, minute, second, fractional second or day period, typed in place.

## Options (`TimeInput`)

- `value?`: `string | null | undefined` — The value: a time like `"14:30"`, or `"14:30:15"` with seconds, or `null`.
- `defaultValue?`: `string | null | undefined` — The value it starts with, when uncontrolled, and goes back to when its form resets.
- `onValueChange?`: `((value: string | null, details: ChangeDetails<DateInputValueChangeReason>) => void) | undefined` — Runs when the value wants to change: once every segment holds something, and again with `null` when one is emptied.
- `granularity?`: `"hour" | "minute" | "second" | undefined` (default `"minute"`) — The smallest unit it shows.
- `hourCycle?`: `12 | 24 | undefined` — A 12 or 24 hour clock.
- `min?`: `string | undefined` — The earliest time, like `"09:00"`.
- `max?`: `string | undefined` — The latest time, like `"17:30"`.
- `locale?`: `string | undefined` — The language whose separators and clock it shows.
- `disabled?`: `boolean | undefined` — Whether it can't be used.
- `readOnly?`: `boolean | undefined` — Whether the value can be seen but not changed.
- `required?`: `boolean | undefined` — Whether a time must be entered before its form submits.
- `name?`: `string | undefined` — The name the value submits under.
- `form?`: `string | undefined` — The id of the form it belongs to, when it isn't inside it.
- `controller?`: `TimeInputController` — Drives it from anywhere.

## State (`TimeInputState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `value`: `string | null` — The value, or `null` while empty or partly filled.
- `segments`: `DateInputSegmentData[]` — The segments in the order the locale shows them, with the text between them.
- `disabled`: `boolean` — Whether it can't be used, by itself or by a `<fieldset>`.
- `readOnly`: `boolean` — Whether the value can be seen but not changed.
- `invalid`: `boolean` — Whether the value is before `min`, after `max` or an unavailable date.

## Example

```tsx
import { TimeInput } from "@ilha/ui-sdk/time-input";
import { input } from "coatx/input";

export function DemoTimeInput() {
  return <TimeInput name="alarm" aria-label="Alarm time" class={input()} />;
}
```

