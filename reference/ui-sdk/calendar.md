# calendar

> Months of days with one tab stop.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Calendar } from "@ilha/ui-sdk/calendar";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/calendar` — `calendar()`, `calendarHeader()`, `calendarHeading()`, `calendarNav()`, `calendarNavButton()`, `calendarGrid()`, `calendarWeekdays()`, `calendarWeekday()`, `calendarWeek()`, `calendarDay()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Calendar` (root) — Months of days with one tab stop.
- `CalendarDay` — A day.
- `CalendarGrid` — One month's grid, a table.
- `CalendarHeading` — 
- `CalendarMonthSelect` — A native select of the months, in the locale, that turns the first month shown.
- `CalendarNext` — Shows the month after.
- `CalendarPrevious` — Shows the month before.
- `CalendarWeekday` — 
- `CalendarWeekdays` — The header row of weekday names, a weekday in each column.
- `CalendarWeeks` — The weeks of the grid's month, a row each, with a day in each cell.
- `CalendarYearSelect` — A native select of the years from `min` to `max`, or 10 either side of the year shown.

## Options (`Calendar`)

- `mode?`: `"multiple" | "single" | "range" | undefined` (default `"single"`) — How many dates it selects: one, any number, or a range from a start to an end.
- `value?`: `CalendarValue<Mode> | undefined` — The selected value: an ISO date for `"single"`, a list for `"multiple"`, `[start, end]` for `"range"`, or `null`.
- `defaultValue?`: `CalendarValue<Mode> | undefined` — The value it starts with, when uncontrolled.
- `onValueChange?`: `((value: CalendarValue, details: ChangeDetails<CalendarValueChangeReason>) => void) | undefined` — Runs when a date is pressed (`"item-press"`), with Enter or Space too, or a controller sets the value (`"imperative"`).
- `month?`: `string | undefined` — The first month shown, like `"2026-10"`.
- `defaultMonth?`: `string | undefined` — The first month it shows, when uncontrolled.
- `onMonthChange?`: `((month: string, details: ChangeDetails<CalendarMonthChangeReason>) => void) | undefined` — Runs when the months shown want to change: Previous or Next, a key moving focus to another month, a press on a day of another month, or a controller.
- `min?`: `string | undefined` — The earliest date that can be picked.
- `max?`: `string | undefined` — The latest date that can be picked.
- `unavailable?`: `string | { from: string; to: string; } | { weekday: readonly number[]; } | { before: string; } | { after: string; } |  …` — Dates that can't be picked, like booked days, as data: ISO dates, `{ from, to }`, `{ weekday: [0, 6] }` for weekends, `{ before }`, `{ after }`, or a function.
- `disabled?`: `boolean | undefined` — Whether nothing can be picked or focused.
- `readOnly?`: `boolean | undefined` — Whether dates can be focused but not picked.
- `deselectable?`: `boolean | undefined` (default `false`) — Whether pressing the selected date again clears it, in `"single"` mode.
- `onFocusedChange?`: `((date: string, details: ChangeDetails<CalendarFocusedChangeReason>) => void) | undefined` — Runs before keys, a press or `focus()` move focus to another day.
- `onAnchorChange?`: `((anchor: string | null, details: ChangeDetails<CalendarAnchorChangeReason>) => void) | undefined` — Runs before a press starts a range, or ends it or Escape drops it, with `null`.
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
- `controller?`: `CalendarController` — Drives it from anywhere.

## State (`CalendarState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `value`: `CalendarValue` — The selected value.
- `month`: `string` — The first month shown.
- `mode`: `CalendarMode` — How it selects.
- `disabled`: `boolean` — Whether nothing can be picked or focused.
- `readOnly`: `boolean` — Whether dates can be focused but not picked.
- `focused`: `string | null` — The date with the tab stop, `null` until days render in the browser.
- `anchor`: `string | null` — A range's start while its end is being picked, else `null`.

## Example

```tsx
import { Calendar, CalendarDay, CalendarGrid, CalendarHeading, CalendarNext, CalendarPrevious, CalendarWeekday, CalendarWeekdays, CalendarWeeks, type CalendarGridCell } from "@ilha/ui-sdk/calendar";
import { calendarDay, calendarGrid, calendarHeader, calendarHeading, calendarNavButton, calendarWeekday } from "coatx/calendar";

export function DemoCalendar() {
  return (
    <Calendar defaultValue="2026-12-15" locale="en-US">
      <div class={calendarHeader()}>
        <CalendarPrevious class={calendarNavButton()}>‹</CalendarPrevious>
        <CalendarHeading class={calendarHeading()} />
        <CalendarNext class={calendarNavButton()}>›</CalendarNext>
      </div>
      <CalendarGrid class={calendarGrid()}>
        <CalendarWeekdays>
          {(i: number) => <CalendarWeekday index={i} class={calendarWeekday()} />}
        </CalendarWeekdays>
        <CalendarWeeks>
          {(cell: CalendarGridCell) => (
            <CalendarDay
              value={cell.date}
              class={calendarDay()}
            />
          )}
        </CalendarWeeks>
      </CalendarGrid>
    </Calendar>
  );
}
```

