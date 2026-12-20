import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, motion, radii, shadows } from "./tokens.stylex.js";

export interface RadioGroupOptions extends CoatxExtraOptions {
  orientation?: "horizontal" | "vertical";
}

export interface RadioRecipeOptions extends CoatxExtraOptions {
  checked?: boolean;
  disabled?: boolean;
  invalid?: boolean;
}

export interface RadioIndicatorOptions extends CoatxExtraOptions {
  checked?: boolean;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const INVALID_RING = `0 0 0 3px color-mix(in oklab, ${colors.destructive} 25%, transparent)`;
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const CHECKED =
  ":is(:checked, [aria-checked=true], [data-state=checked], [data-checked])";

const INVALID = ":is(:user-invalid, [aria-invalid=true], [data-invalid])";
const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";

export const radioStyles = stylex.create({
  base: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: colors.inputBackground,
    borderColor: {
      default: colors.input,
      ":focus-visible": colors.ring,
      [CHECKED]: colors.primary,
      [INVALID]: {
        default: colors.destructive,
        ":focus-visible": colors.destructive,
      },
    },
    borderRadius: radii.full,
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
    color: colors.primary,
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
    transitionProperty: "transform, border-color, box-shadow, color",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: "1rem",
  },
  checked: {
    borderColor: colors.primary,
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  group: {
    display: "grid",
    gap: "0.75rem",
  },
  groupHorizontal: {
    alignItems: "center",
    display: "flex",
    flexWrap: "wrap",
    gap: "1rem",
  },
  indicator: {
    backgroundColor: colors.primary,
    borderRadius: radii.full,
    display: "block",
    height: "0.5rem",
    opacity: 1,
    pointerEvents: "none",
    transform: "scale(1)",
    transitionDuration: "140ms",
    transitionProperty: {
      default: "transform, opacity",
      [REDUCED_MOTION]: "opacity",
    },
    transitionTimingFunction: motion.easeOut,
    width: "0.5rem",
  },
  indicatorHidden: {
    opacity: 0,
    transform: {
      default: "scale(0.65)",
      [REDUCED_MOTION]: "scale(1)",
    },
  },
  invalid: {
    borderColor: colors.destructive,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": INVALID_RING,
    },
  },
});

/** Container for a radio group. */
export const radioGroup = (options: RadioGroupOptions = {}): string => {
  const { orientation = "vertical" } = options;

  return cx(
    [
      radioStyles.group,
      orientation === "horizontal" && radioStyles.groupHorizontal,
    ],
    options
  );
};

/** shadcn/ui circular radio button recipe. */
export const radio = (options: RadioRecipeOptions = {}): string => {
  const { checked = false, disabled = false, invalid = false } = options;

  return cx(
    [
      radioStyles.base,
      checked && radioStyles.checked,
      disabled && radioStyles.disabled,
      invalid && radioStyles.invalid,
    ],
    options
  );
};

/** Inner dot indicator for a checked radio item. */
export const radioIndicator = (options: RadioIndicatorOptions = {}): string => {
  const { checked = true } = options;

  return cx(
    [radioStyles.indicator, !checked && radioStyles.indicatorHidden],
    options
  );
};
