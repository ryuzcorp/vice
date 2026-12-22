# date-picker

> The root, and the hidden inputs that submit ISO dates.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { DatePicker } from "@ilha/ui-sdk/date-picker";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/input` — `input()`, `inputGroup()`, `inputAddon()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `DatePicker` (root) — The root, and the hidden inputs that submit ISO dates.
- `DatePickerClear` — Clears the value and focuses the input.
- `DatePickerContent` — The popup.
- `DatePickerHint` — The format to type, like "MM/DD/YYYY".
- `DatePickerInput` — A text input that reads a date typed in the page's language on Enter or blur.
- `DatePickerPreset` — Selects the value it holds, like the last 7 days.
- `DatePickerTrigger` — Opens the calendar.

## Options (`DatePicker`)

- `disabled?`: `boolean | undefined` — Whether nothing can be picked or focused.
- `readOnly?`: `boolean | undefined` — Whether dates can be focused but not picked.
- `min?`: `string | undefined` — The earliest date that can be picked.
- `max?`: `string | undefined` — The latest date that can be picked.
- `month?`: `string | undefined` — The first month shown, like `"2026-10"`.
- `defaultMonth?`: `string | undefined` — The first month it shows, when uncontrolled.
- `unavailable?`: `string | { from: string; to: string; } | { weekday: readonly number[]; } | { before: string; } | { after: string; } |  …` — Dates that can't be picked, like booked days, as data: ISO dates, `{ from, to }`, `{ weekday: [0, 6] }` for weekends, `{ before }`, `{ after }`, or a function.
- `months?`: `number | undefined` (default `1`) — How many months show side by side, each in its own grid.
- `pageBy?`: `"month" | "page" | undefined` (default `"month"`) — Whether Previous, Next and keys turn one month, or all the months shown.
- `locale?`: `string | undefined` — The language of the names and labels.
- `weekStartsOn?`: `number | undefined` — The first day of the week, 0 for Sunday.
- `weekdayFormat?`: `"narrow" | "short" | "long" | "two-letter" | undefined` (default `"short"`) — How weekday headers are written: "S", "Sun", "Sunday", or "Su" with `two-letter`.
- `monthFormat?`: `"narrow" | "short" | "long" | undefined` (default `"long"`) — How month names are written, in the heading and the month select.
- `fixedWeeks?`: `boolean | undefined` (default `false`) — Whether every month shows six weeks, so the calendar doesn't change height.
- `showOutsideDays?`: `boolean | undefined` (default `true`) — Whether the days of the months before and after show at the edges.
- `today?`: `string | undefined` — Today's date, for `aria-current` and the starting month.
- `timeZone?`: `string | undefined` — The time zone that says what day today is, like `"America/New_York"`.
- `minDays?`: `number | undefined` — The fewest days a range can span, counting both ends.
- `maxDays?`: `number | undefined` — The most days a range can span, counting both ends.
- `allowUnavailable?`: `boolean | undefined` — Whether a range may hold unavailable dates, like a stay over a booked night.
- `container?`: `Element | DocumentFragment | null | undefined` — Renders the popup into this element instead of in place, like a container inside a shadow root or an iframe.
- `mode?`: `"single" | "range" | undefined` (default `"single"`) — How many dates it selects: one, or a range from a start to an end, with an input for each.
- `value?`: `null | string | [string, string] | undefined` — The selected value: an ISO date, `[start, end]` in range mode, or `null`.
- `defaultValue?`: `null | string | [string, string] | undefined` — The value it starts with, when uncontrolled, and goes back to when its form resets.
- `onValueChange?`: `((value: DatePickerValue, details: ChangeDetails<DatePickerValueChangeReason>) => void) | undefined` — Runs when a date is picked in the calendar (`"item-press"`), a typed date is committed on Enter or blur (`"input-commit"`), a preset or Clear is pressed, the form resets, or a controller sets it.
- `onMonthChange?`: `((month: string, details: ChangeDetails<DatePickerMonthChangeReason>) => void) | undefined` — Runs when the months the calendar shows want to change, as in Calendar, or a typed date or a preset turns them.
- `open?`: `boolean | undefined` — Whether the popup is open.
- `defaultOpen?`: `boolean | undefined` (default `false`) — Whether the popup starts open, when uncontrolled.
- `onOpenChange?`: `((open: boolean, details: ChangeDetails<DatePickerOpenChangeReason>) => void) | undefined` — Runs when the popup wants to open or close.
- `onOpenChangeComplete?`: `((open: boolean) => void) | undefined` — Runs once the popup has finished opening or closing, after any animation.
- `closeOnSelect?`: `boolean | undefined` (default `true`) — Whether picking a date, or a range's end, or pressing a preset closes the popup.
- `presentation?`: `PresentationSetting<"popover"> | undefined` (default `"popover"`) — How the popup presents.
- `name?`: `string | undefined` — The name the date submits under, as an ISO date.
- `startName?`: `string | undefined` — The name a range's start submits under.
- `endName?`: `string | undefined` — The name a range's end submits under.
- `form?`: `string | undefined` — The id of the form it belongs to, when it isn't inside it.
- `required?`: `boolean | undefined` — Whether a date must be entered before its form submits.
- `controller?`: `DatePickerController` — Drives it from anywhere.
- `dismissible?`: `boolean | undefined` (default `true`) — Whether Escape, an outside press, focus or the window leaving, Android's back gesture and a sheet's swipe can close it.
- `onDismissAttempt?`: `((details: { reason: "outside-press"; event?: MouseEvent | undefined; } | { reason: "escape-key"; event?: KeyboardEven …` — Runs when `dismissible` refused a dismissal made on purpose: Escape, an outside press, back or a swipe.

## State (`DatePickerState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `value`: `DatePickerValue` — The selected value.
- `mode`: `DatePickerMode` — How it selects.
- `open`: `boolean` — Whether the popup is open.
- `disabled`: `boolean` — Whether it can't be used.
- `readOnly`: `boolean` — Whether dates can be seen but not changed.
- `invalid`: `boolean` — Whether an input holds text that isn't a date that can be picked.

## Example

```tsx
import { DatePicker, DatePickerContent, DatePickerInput, DatePickerTrigger } from "@ilha/ui-sdk/date-picker";
import { button } from "coatx/button";
import { input } from "coatx/input";
import { popoverContent } from "coatx/popover";

export function DemoDatePicker() {
  return (
    <DatePicker locale="en-US" defaultValue="2026-12-15">
      <DatePickerInput aria-label="Event date" class={input({ size: "sm" })} />
      <DatePickerTrigger class={button({ size: "iconSm", variant: "outline" })}>📅</DatePickerTrigger>
      <DatePickerContent class={popoverContent()}>Pick a date.</DatePickerContent>
    </DatePicker>
  );
}
```

