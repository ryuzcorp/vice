import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii } from "./tokens.stylex.js";

export type CalendarPartOptions = CoatxExtraOptions;

export interface CalendarDayOptions extends CoatxExtraOptions {
  selected?: boolean;
  today?: boolean;
  outside?: boolean;
  rangeStart?: boolean;
  rangeMiddle?: boolean;
  rangeEnd?: boolean;
  disabled?: boolean;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const SELECTED =
  ":is([aria-selected=true], [data-selected], [data-state=active])";

const TODAY = ":is([data-today], [aria-current=date])";
const RANGE_START = ":is([data-range-start])";
const RANGE_MIDDLE = ":is([data-range-middle])";
const RANGE_END = ":is([data-range-end])";
const OUTSIDE = ":is([data-outside])";

const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";

export const calendarStyles = stylex.create({
  day: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
      [SELECTED]: colors.primary,
      [TODAY]: colors.accent,
      [RANGE_MIDDLE]: colors.accent,
      [RANGE_START]: colors.primary,
      [RANGE_END]: colors.primary,
    },
    borderColor: "transparent",
    borderEndEndRadius: {
      default: null,
      [RANGE_START]: 0,
    },
    borderEndStartRadius: {
      default: null,
      [RANGE_END]: 0,
    },
    borderRadius: {
      default: radii.md,
      [RANGE_MIDDLE]: 0,
    },
    borderStartEndRadius: {
      default: null,
      [RANGE_START]: 0,
    },
    borderStartStartRadius: {
      default: null,
      [RANGE_END]: 0,
    },
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    boxSizing: "border-box",
    color: {
      default: colors.foreground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accentForeground,
      },
      [SELECTED]: colors.primaryForeground,
      [TODAY]: colors.accentForeground,
      [RANGE_MIDDLE]: colors.accentForeground,
      [RANGE_START]: colors.primaryForeground,
      [RANGE_END]: colors.primaryForeground,
      [OUTSIDE]: colors.mutedForeground,
    },
    cursor: {
      default: "pointer",
      ":disabled": "not-allowed",
      [DISABLED]: "not-allowed",
    },
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontVariantNumeric: "tabular-nums",
    fontWeight: {
      default: 400,
      [SELECTED]: 500,
      [TODAY]: 500,
      [RANGE_START]: 500,
      [RANGE_END]: 500,
    },
    height: "2.25rem",
    lineHeight: "2.25rem",
    opacity: {
      default: 1,
      [DISABLED]: 0.4,
      [OUTSIDE]: 0.5,
    },
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    outlineStyle: "none",
    paddingBlock: 0,
    paddingInline: 0,
    textAlign: "center",
    touchAction: "manipulation",
    transform: {
      default: "none",
      ":active": {
        default: "scale(0.95)",
        [REDUCED_MOTION]: "none",
      },
    },
    transitionDuration: "140ms",
    transitionProperty: "transform, background-color, color, box-shadow",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    verticalAlign: "middle",
    WebkitTapHighlightColor: "transparent",
    width: "2.25rem",
  },
  dayDisabled: {
    cursor: "not-allowed",
    opacity: 0.4,
    pointerEvents: "none",
  },
  dayOutside: {
    color: colors.mutedForeground,
    opacity: 0.5,
  },
  dayRangeEnd: {
    borderEndStartRadius: 0,
    borderStartStartRadius: 0,
  },
  dayRangeMiddle: {
    backgroundColor: colors.accent,
    borderRadius: 0,
    color: colors.accentForeground,
  },
  dayRangeStart: {
    borderEndEndRadius: 0,
    borderStartEndRadius: 0,
  },
  daySelected: {
    backgroundColor: colors.primary,
    color: colors.primaryForeground,
    fontWeight: 500,
  },
  dayToday: {
    backgroundColor: colors.accent,
    color: colors.accentForeground,
    fontWeight: 500,
  },
  grid: {
    borderCollapse: "separate",
    borderSpacing: "2px",
    width: "100%",
  },
  header: {
    alignItems: "center",
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "0.5rem",
  },
  heading: {
    color: colors.foreground,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: 500,
    marginBlock: 0,
  },
  nav: {
    alignItems: "center",
    display: "inline-flex",
    gap: "0.25rem",
  },
  navButton: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
    },
    borderColor: colors.border,
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    color: {
      default: colors.foreground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accentForeground,
      },
    },
    cursor: "pointer",
    display: "inline-flex",
    height: "1.75rem",
    justifyContent: "center",
    outlineStyle: "none",
    paddingBlock: 0,
    paddingInline: 0,
    touchAction: "manipulation",
    transform: {
      default: "none",
      ":active": {
        default: "scale(0.95)",
        [REDUCED_MOTION]: "none",
      },
    },
    transitionDuration: "140ms",
    transitionProperty: "transform, background-color, color, box-shadow",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: "1.75rem",
  },
  root: {
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderStyle: "solid",
    borderWidth: 1,
    boxSizing: "border-box",
    color: colors.foreground,
    display: "inline-flex",
    flexDirection: "column",
    fontFamily: fonts.sans,
    paddingBlock: "0.75rem",
    paddingInline: "0.75rem",
    width: "fit-content",
  },
  week: {
    display: "grid",
    gap: "0.125rem",
    gridTemplateColumns: "repeat(7, 2.25rem)",
  },
  weekday: {
    color: colors.mutedForeground,
    fontSize: "0.75rem",
    fontWeight: 500,
    height: "2rem",
    paddingBlock: 0,
    paddingInline: 0,
    textAlign: "center",
    userSelect: "none",
    verticalAlign: "middle",
    width: "2.25rem",
  },
  weekdays: {
    display: "grid",
    gap: "0.125rem",
    gridTemplateColumns: "repeat(7, 2.25rem)",
  },
});

/** Root shadcn/ui calendar surface (also pairs with `popover` for Date Picker). */
export const calendar = (options: CalendarPartOptions = {}): string =>
  cx([calendarStyles.root], options);

/** Calendar month header bar. */
export const calendarHeader = (options: CalendarPartOptions = {}): string =>
  cx([calendarStyles.header], options);

/** Month + year heading slot. */
export const calendarHeading = (options: CalendarPartOptions = {}): string =>
  cx([calendarStyles.heading], options);

/** Previous/next month button cluster. */
export const calendarNav = (options: CalendarPartOptions = {}): string =>
  cx([calendarStyles.nav], options);

/** Previous/next month button. */
export const calendarNavButton = (options: CalendarPartOptions = {}): string =>
  cx([calendarStyles.navButton], options);

/** Calendar grid wrapper. */
export const calendarGrid = (options: CalendarPartOptions = {}): string =>
  cx([calendarStyles.grid], options);

/** 7-column weekday header row. */
export const calendarWeekdays = (options: CalendarPartOptions = {}): string =>
  cx([calendarStyles.weekdays], options);

/** Individual weekday label cell (`Mo`, `Tu`, ...). */
export const calendarWeekday = (options: CalendarPartOptions = {}): string =>
  cx([calendarStyles.weekday], options);

/** 7-column week row. */
export const calendarWeek = (options: CalendarPartOptions = {}): string =>
  cx([calendarStyles.week], options);

/** Individual interactive day button with selected, today, outside, and range states. */
export const calendarDay = (options: CalendarDayOptions = {}): string => {
  const {
    disabled = false,
    outside = false,
    rangeEnd = false,
    rangeMiddle = false,
    rangeStart = false,
    selected = false,
    today = false,
  } = options;

  return cx(
    [
      calendarStyles.day,
      today && calendarStyles.dayToday,
      outside && calendarStyles.dayOutside,
      rangeMiddle && calendarStyles.dayRangeMiddle,
      (selected || rangeStart || rangeEnd) && calendarStyles.daySelected,
      rangeStart && calendarStyles.dayRangeStart,
      rangeEnd && calendarStyles.dayRangeEnd,
      disabled && calendarStyles.dayDisabled,
    ],
    options
  );
};
