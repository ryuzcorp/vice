import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, motion, radii, shadows } from "./tokens.stylex.js";

export interface CheckboxRecipeOptions extends CoatxExtraOptions {
  checked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  invalid?: boolean;
}

export interface CheckboxIndicatorOptions extends CoatxExtraOptions {
  checked?: boolean;
}

export interface CheckboxGroupOptions extends CoatxExtraOptions {
  orientation?: "horizontal" | "vertical";
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const INVALID_RING = `0 0 0 3px color-mix(in oklab, ${colors.destructive} 25%, transparent)`;
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const CHECKED =
  ":is(:checked, [aria-checked=true], [data-state=checked], [data-checked])";

const INDETERMINATE =
  ":is(:indeterminate, [aria-checked=mixed], [data-state=indeterminate], [data-indeterminate])";

const INVALID = ":is(:user-invalid, [aria-invalid=true], [data-invalid])";
const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";

export const checkboxStyles = stylex.create({
  base: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: {
      default: colors.inputBackground,
      [CHECKED]: colors.primary,
      [INDETERMINATE]: colors.primary,
    },
    borderColor: {
      default: colors.input,
      ":focus-visible": colors.ring,
      [CHECKED]: colors.primary,
      [INDETERMINATE]: colors.primary,
      [INVALID]: {
        default: colors.destructive,
        ":focus-visible": colors.destructive,
      },
    },
    borderRadius: radii.xs,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": FOCUS_RING,
      [INVALID]: {
        default: shadows.xs,
        ":focus-visible": INVALID_RING,
      },
    },
    boxSizing: "border-box",
    color: colors.primaryForeground,
    cursor: {
      default: "pointer",
      ":disabled": "not-allowed",
      [DISABLED]: "not-allowed",
    },
    display: "inline-flex",
    flexShrink: 0,
    height: "1rem",
    justifyContent: "center",
    opacity: {
      default: 1,
      ":disabled": 0.5,
      [DISABLED]: 0.5,
    },
    outlineStyle: "none",
    paddingBlock: 0,
    paddingInline: 0,
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    touchAction: "manipulation",
    transform: {
      default: "none",
      ":active": {
        default: "scale(0.95)",
        [REDUCED_MOTION]: "none",
      },
    },
    transitionDuration: "140ms",
    transitionProperty:
      "transform, background-color, border-color, box-shadow, color",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: "1rem",
  },
  checked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    color: colors.primaryForeground,
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  group: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  groupHorizontal: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: "1rem",
  },
  indicator: {
    alignItems: "center",
    color: "currentColor",
    display: "inline-flex",
    height: "0.875rem",
    justifyContent: "center",
    pointerEvents: "none",
    width: "0.875rem",
  },
  indicatorHidden: {
    opacity: 0,
  },
  invalid: {
    borderColor: colors.destructive,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": INVALID_RING,
    },
  },
});

/** shadcn/ui checkbox button recipe. */
export const checkbox = (options: CheckboxRecipeOptions = {}): string => {
  const {
    checked = false,
    disabled = false,
    indeterminate = false,
    invalid = false,
  } = options;

  return cx(
    [
      checkboxStyles.base,
      (checked || indeterminate) && checkboxStyles.checked,
      disabled && checkboxStyles.disabled,
      invalid && checkboxStyles.invalid,
    ],
    options
  );
};

/** Checkmark / dash indicator inside a checkbox. */
export const checkboxIndicator = (
  options: CheckboxIndicatorOptions = {}
): string => {
  const { checked = true } = options;

  return cx(
    [checkboxStyles.indicator, !checked && checkboxStyles.indicatorHidden],
    options
  );
};

/** Container for a group of checkboxes. */
export const checkboxGroup = (options: CheckboxGroupOptions = {}): string => {
  const { orientation = "vertical" } = options;

  return cx(
    [
      checkboxStyles.group,
      orientation === "horizontal" && checkboxStyles.groupHorizontal,
    ],
    options
  );
};
