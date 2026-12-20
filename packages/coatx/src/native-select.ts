import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type NativeSelectSize = "default" | "sm";

export interface NativeSelectOptions extends CoatxExtraOptions {
  size?: NativeSelectSize;
  invalid?: boolean;
  disabled?: boolean;
}

export type NativeSelectPartOptions = CoatxExtraOptions;

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const INVALID_RING = `0 0 0 3px color-mix(in oklab, ${colors.destructive} 25%, transparent)`;
const COARSE_POINTER = "@media (pointer: coarse)";

const INVALID = ":is(:user-invalid, [aria-invalid=true], [data-invalid])";
const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";

export const nativeSelectStyles = stylex.create({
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
      default: "pointer",
      ":disabled": "not-allowed",
      [DISABLED]: "not-allowed",
    },
    display: "block",
    fontFamily: fonts.sans,
    fontSize: {
      default: "0.875rem",
      [COARSE_POINTER]: "1rem",
    },
    height: "2.25rem",
    lineHeight: 1.25,
    opacity: {
      default: 1,
      ":disabled": 0.5,
      [DISABLED]: 0.5,
    },
    outlineStyle: "none",
    paddingBlock: "0.25rem",
    paddingInlineEnd: "2.25rem",
    paddingInlineStart: "0.75rem",
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    touchAction: "manipulation",
    transitionDuration: "150ms",
    transitionProperty: "border-color, box-shadow, color",
    transitionTimingFunction: motion.easeOut,
    WebkitTapHighlightColor: "transparent",
    width: "100%",
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  icon: {
    alignItems: "center",
    color: colors.mutedForeground,
    display: "inline-flex",
    pointerEvents: "none",
    position: "absolute",
    insetInlineEnd: "0.75rem",
    top: "50%",
    transform: "translateY(-50%)",
  },
  invalid: {
    borderColor: colors.destructive,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": INVALID_RING,
    },
  },
  sizeSm: {
    fontSize: {
      default: "0.8125rem",
      [COARSE_POINTER]: "1rem",
    },
    height: "2rem",
    paddingInlineEnd: "2rem",
    paddingInlineStart: "0.625rem",
  },
  wrapper: {
    display: "inline-block",
    position: "relative",
    width: "fit-content",
  },
});

/** Styled native HTML `<select>` recipe (16px on coarse pointers to prevent iOS zoom). */
export const nativeSelect = (options: NativeSelectOptions = {}): string => {
  const { disabled = false, invalid = false, size = "default" } = options;

  return cx(
    [
      nativeSelectStyles.base,
      size === "sm" && nativeSelectStyles.sizeSm,
      disabled && nativeSelectStyles.disabled,
      invalid && nativeSelectStyles.invalid,
    ],
    options
  );
};

/** Relative wrapper around `<select>` and its custom chevron icon. */
export const nativeSelectWrapper = (
  options: NativeSelectPartOptions = {}
): string => cx([nativeSelectStyles.wrapper], options);

/** Trailing chevron slot inside `nativeSelectWrapper()`. */
export const nativeSelectIcon = (
  options: NativeSelectPartOptions = {}
): string => cx([nativeSelectStyles.icon], options);
