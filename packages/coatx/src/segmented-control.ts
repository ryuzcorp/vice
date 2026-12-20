import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type SegmentedOrientation = "horizontal" | "vertical";

export type SegmentedSize = "default" | "sm";

export interface SegmentedControlOptions extends CoatxExtraOptions {
  orientation?: SegmentedOrientation;
  disabled?: boolean;
  fullWidth?: boolean;
}

export interface SegmentedControlItemOptions extends CoatxExtraOptions {
  checked?: boolean;
  disabled?: boolean;
  size?: SegmentedSize;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const PRESSED = ":is([aria-pressed=true], [data-state=on], [data-pressed])";

const SELECTED =
  ":is([aria-selected=true], [data-selected], [data-state=active])";

const CHECKED =
  ":is(:checked, [aria-checked=true], [data-state=checked], [data-checked])";

const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";

export const segmentedControlStyles = stylex.create({
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  fullWidth: {
    display: "flex",
    width: "100%",
  },
  indicator: {
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderRadius: radii.sm,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: shadows.xs,
    boxSizing: "border-box",
    insetBlock: "0.1875rem",
    insetInlineStart: 0,
    pointerEvents: "none",
    position: "absolute",
    transitionDuration: {
      default: "180ms",
      [REDUCED_MOTION]: "0ms",
    },
    transitionProperty: "transform, width, height",
    transitionTimingFunction: motion.easeOut,
  },
  item: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: {
      default: "transparent",
      [PRESSED]: colors.background,
      [SELECTED]: colors.background,
      [CHECKED]: colors.background,
    },
    borderColor: {
      default: "transparent",
      [PRESSED]: colors.border,
      [SELECTED]: colors.border,
      [CHECKED]: colors.border,
    },
    borderRadius: radii.sm,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
      [PRESSED]: {
        default: shadows.xs,
        ":focus-visible": FOCUS_RING,
      },
      [SELECTED]: {
        default: shadows.xs,
        ":focus-visible": FOCUS_RING,
      },
      [CHECKED]: {
        default: shadows.xs,
        ":focus-visible": FOCUS_RING,
      },
    },
    boxSizing: "border-box",
    color: {
      default: colors.mutedForeground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.foreground,
      },
      [PRESSED]: colors.foreground,
      [SELECTED]: colors.foreground,
      [CHECKED]: colors.foreground,
    },
    cursor: {
      default: "pointer",
      ":disabled": "not-allowed",
      [DISABLED]: "not-allowed",
    },
    display: "inline-flex",
    flexGrow: 1,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: 500,
    gap: "0.375rem",
    height: "1.875rem",
    justifyContent: "center",
    lineHeight: 1.25,
    opacity: {
      default: 1,
      ":disabled": 0.5,
      [DISABLED]: 0.5,
    },
    outlineStyle: "none",
    paddingBlock: "0.25rem",
    paddingInline: "0.75rem",
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    position: "relative",
    touchAction: "manipulation",
    transform: {
      default: "none",
      ":active": {
        default: "scale(0.98)",
        [REDUCED_MOTION]: "none",
      },
    },
    transitionDuration: "150ms",
    transitionProperty:
      "transform, background-color, border-color, color, box-shadow",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    whiteSpace: "nowrap",
    zIndex: 1,
  },
  itemChecked: {
    backgroundColor: colors.background,
    borderColor: colors.border,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": FOCUS_RING,
    },
    color: colors.foreground,
  },
  itemSm: {
    fontSize: "0.8125rem",
    height: "1.625rem",
    paddingInline: "0.625rem",
  },
  root: {
    alignItems: "center",
    backgroundColor: colors.muted,
    borderRadius: radii.md,
    boxSizing: "border-box",
    color: colors.mutedForeground,
    cursor: {
      default: "default",
      [DISABLED]: "not-allowed",
    },
    display: "inline-flex",
    gap: "0.1875rem",
    opacity: {
      default: 1,
      [DISABLED]: 0.5,
    },
    paddingBlock: "0.1875rem",
    paddingInline: "0.1875rem",
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    position: "relative",
  },
  vertical: {
    alignItems: "stretch",
    flexDirection: "column",
  },
});

/** Root track for a segmented control (e.g. Appearance switcher). */
export const segmentedControl = (
  options: SegmentedControlOptions = {}
): string => {
  const {
    disabled = false,
    fullWidth = false,
    orientation = "horizontal",
  } = options;

  return cx(
    [
      segmentedControlStyles.root,
      orientation === "vertical" && segmentedControlStyles.vertical,
      fullWidth && segmentedControlStyles.fullWidth,
      disabled && segmentedControlStyles.disabled,
    ],
    options
  );
};

/** Individual segment button; pass `checked: state.checked` from `@ilha/ui-sdk`. */
export const segmentedControlItem = (
  options: SegmentedControlItemOptions = {}
): string => {
  const { checked = false, disabled = false, size = "default" } = options;

  return cx(
    [
      segmentedControlStyles.item,
      size === "sm" && segmentedControlStyles.itemSm,
      checked && segmentedControlStyles.itemChecked,
      disabled && segmentedControlStyles.disabled,
    ],
    options
  );
};

/** Optional sliding indicator backing element. */
export const segmentedControlIndicator = (extra?: CoatxExtraOptions): string =>
  cx([segmentedControlStyles.indicator], extra);
