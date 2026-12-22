# calendar

> Month-grid calendar recipes supporting selection, today rings, outside days, and date ranges.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { calendar, calendarHeader, calendarHeading, calendarNav, calendarNavButton, calendarGrid, calendarWeekdays, calendarWeekday, calendarWeek, calendarDay } from "coatx/calendar";`

## Recipes

- `calendarStyles` — Compiled StyleX style map
- `calendar()` — Bordered calendar surface container
- `calendarHeader()` — Month heading + navigation header bar
- `calendarHeading()` — Month & year caption
- `calendarNav()` — Navigation button group
- `calendarNavButton()` — Previous / next month icon button
- `calendarGrid()` — Vertical grid wrapping weekdays and weeks
- `calendarWeekdays()` — 7-column weekday header row
- `calendarWeekday()` — Individual weekday label cell
- `calendarWeek()` — 7-column week row
- `calendarDay()` — Day button (`selected`, `today`, `outside`, `rangeStart`, `rangeMiddle`, `rangeEnd`, `disabled`)

## Options (`calendarDay`)

- `selected?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `today?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `outside?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `rangeStart?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `rangeMiddle?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `rangeEnd?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import {
  calendar,
  calendarDay,
  calendarGrid,
  calendarHeader,
  calendarHeading,
  calendarNav,
  calendarNavButton,
  calendarWeek,
  calendarWeekday,
  calendarWeekdays,
} from "coatx/calendar";
```


Also exported: `calendarStyles` — compiled StyleX maps for direct composition.
