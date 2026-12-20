import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export interface TextareaRecipeOptions extends CoatxExtraOptions {
  invalid?: boolean;
  disabled?: boolean;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const INVALID_RING = `0 0 0 3px color-mix(in oklab, ${colors.destructive} 25%, transparent)`;
const COARSE_POINTER = "@media (pointer: coarse)";

const INVALID = ":is(:user-invalid, [aria-invalid=true], [data-invalid])";
const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";

export const textareaStyles = stylex.create({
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
    minHeight: "4rem",
    opacity: {
      default: 1,
      ":disabled": 0.5,
      [DISABLED]: 0.5,
    },
    outlineStyle: "none",
    paddingBlock: "0.5rem",
    paddingInline: "0.75rem",
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    resize: "vertical",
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
  invalid: {
    borderColor: colors.destructive,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": INVALID_RING,
    },
  },
});

/** shadcn/ui textarea recipe returning `{ class, style }`. */
export const textarea = (options: TextareaRecipeOptions = {}): string => {
  const { disabled = false, invalid = false } = options;

  return cx(
    [
      textareaStyles.base,
      disabled && textareaStyles.disabled,
      invalid && textareaStyles.invalid,
    ],
    options
  );
};
