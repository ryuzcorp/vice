import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type InputSize = "default" | "sm" | "lg";

export interface InputRecipeOptions extends CoatxExtraOptions {
  size?: InputSize;
  invalid?: boolean;
  disabled?: boolean;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const INVALID_RING = `0 0 0 3px color-mix(in oklab, ${colors.destructive} 25%, transparent)`;
const COARSE_POINTER = "@media (pointer: coarse)";

const INVALID = ":is(:user-invalid, [aria-invalid=true], [data-invalid])";
const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";

export const inputStyles = stylex.create({
  addon: {
    alignItems: "center",
    color: colors.mutedForeground,
    display: "inline-flex",
    flexShrink: 0,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    paddingInline: "0.625rem",
    userSelect: "none",
  },
  base: {
    appearance: "none",
    backgroundColor: colors.inputBackground,
    borderColor: {
      default: colors.input,
      ":focus-visible": colors.ring,
      [INVALID]: {
        default: colors.destructive,
        ":focus-visible": colors.destructive,
      },
    },
    borderRadius: radii.md,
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
    color: colors.foreground,
    cursor: {
      default: "text",
      ":disabled": "not-allowed",
      [DISABLED]: "not-allowed",
    },
    display: "flex",
    fontFamily: fonts.sans,
    fontSize: {
      default: "0.875rem",
      [COARSE_POINTER]: "1rem",
    },
    lineHeight: 1.5,
    minWidth: 0,
    opacity: {
      default: 1,
      ":disabled": 0.5,
      [DISABLED]: 0.5,
    },
    outlineStyle: "none",
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    transitionDuration: "150ms",
    transitionProperty: "border-color, box-shadow, color",
    transitionTimingFunction: motion.easeOut,
    WebkitTapHighlightColor: "transparent",
    width: "100%",
    "::placeholder": {
      color: colors.mutedForeground,
    },
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  group: {
    alignItems: "center",
    backgroundColor: colors.inputBackground,
    borderColor: {
      default: colors.input,
      ":focus-within": colors.ring,
    },
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: shadows.xs,
      ":focus-within": FOCUS_RING,
    },
    boxSizing: "border-box",
    display: "flex",
    width: "100%",
  },
  invalid: {
    borderColor: colors.destructive,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": INVALID_RING,
    },
  },
  sizeDefault: {
    height: "2.25rem",
    paddingBlock: "0.25rem",
    paddingInline: "0.75rem",
  },
  sizeLg: {
    height: "2.5rem",
    paddingBlock: "0.5rem",
    paddingInline: "0.875rem",
  },
  sizeSm: {
    fontSize: {
      default: "0.8125rem",
      [COARSE_POINTER]: "1rem",
    },
    height: "2rem",
    paddingBlock: "0.25rem",
    paddingInline: "0.625rem",
  },
});

const sizeMap = {
  default: inputStyles.sizeDefault,
  lg: inputStyles.sizeLg,
  sm: inputStyles.sizeSm,
} as const;

/** shadcn/ui text input recipe returning `{ class, style }`. */
export const input = (options: InputRecipeOptions = {}): string => {
  const { disabled = false, invalid = false, size = "default" } = options;

  return cx(
    [
      inputStyles.base,
      sizeMap[size],
      disabled && inputStyles.disabled,
      invalid && inputStyles.invalid,
    ],
    options
  );
};

/** Input group wrapper for inputs paired with leading/trailing addons or clear buttons. */
export const inputGroup = (extra?: CoatxExtraOptions): string =>
  cx([inputStyles.group], extra);

/** Leading or trailing addon inside an `inputGroup()`. */
export const inputAddon = (extra?: CoatxExtraOptions): string =>
  cx([inputStyles.addon], extra);
