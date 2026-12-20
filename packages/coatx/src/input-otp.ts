import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type InputOtpPartOptions = CoatxExtraOptions;

export interface InputOtpSlotOptions extends CoatxExtraOptions {
  active?: boolean;
  invalid?: boolean;
  disabled?: boolean;
}

const blink = stylex.keyframes({
  "0%": { opacity: 1 },
  "50%": { opacity: 0 },
  "100%": { opacity: 1 },
});

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const INVALID_RING = `0 0 0 3px color-mix(in oklab, ${colors.destructive} 25%, transparent)`;
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const INVALID = ":is(:user-invalid, [aria-invalid=true], [data-invalid])";
const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";
const CURRENT = ":is([aria-current=page], [aria-current=true], [data-active])";

const SELECTED =
  ":is([aria-selected=true], [data-selected], [data-state=active])";

const PRESSED = ":is([aria-pressed=true], [data-state=on], [data-pressed])";

export const inputOtpStyles = stylex.create({
  caret: {
    animationDuration: "1s",
    animationIterationCount: "infinite",
    animationName: {
      default: blink,
      [REDUCED_MOTION]: "none",
    },
    backgroundColor: colors.foreground,
    borderRadius: radii.full,
    height: "1rem",
    pointerEvents: "none",
    width: 1.5,
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  group: {
    alignItems: "center",
    display: "inline-flex",
    gap: "0.375rem",
  },
  root: {
    alignItems: "center",
    display: "inline-flex",
    gap: "0.5rem",
  },
  separator: {
    alignItems: "center",
    color: colors.mutedForeground,
    display: "inline-flex",
    justifyContent: "center",
    userSelect: "none",
  },
  slot: {
    alignItems: "center",
    backgroundColor: colors.inputBackground,
    borderColor: {
      default: colors.input,
      [INVALID]: colors.destructive,
      [CURRENT]: colors.ring,
      [SELECTED]: colors.ring,
      [PRESSED]: colors.ring,
    },
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: shadows.xs,
      [INVALID]: INVALID_RING,
      [CURRENT]: FOCUS_RING,
      [SELECTED]: FOCUS_RING,
      [PRESSED]: FOCUS_RING,
    },
    boxSizing: "border-box",
    color: colors.foreground,
    cursor: {
      default: "text",
      [DISABLED]: "not-allowed",
    },
    display: "inline-flex",
    fontFamily: fonts.mono,
    fontSize: "1rem",
    fontVariantNumeric: "tabular-nums",
    fontWeight: 500,
    height: "2.5rem",
    justifyContent: "center",
    opacity: {
      default: 1,
      [DISABLED]: 0.5,
    },
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    position: "relative",
    transitionDuration: "140ms",
    transitionProperty: "border-color, box-shadow",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    width: "2.25rem",
    zIndex: {
      default: "auto",
      [CURRENT]: 1,
      [SELECTED]: 1,
      [PRESSED]: 1,
    },
  },
  slotActive: {
    borderColor: colors.ring,
    boxShadow: FOCUS_RING,
    zIndex: 1,
  },
  slotInvalid: {
    borderColor: colors.destructive,
    boxShadow: INVALID_RING,
  },
});

/** Root OTP input container. */
export const inputOtp = (options: InputOtpPartOptions = {}): string =>
  cx([inputOtpStyles.root], options);

/** Group of OTP character slots. */
export const inputOtpGroup = (options: InputOtpPartOptions = {}): string =>
  cx([inputOtpStyles.group], options);

/** Individual OTP character slot box. */
export const inputOtpSlot = (options: InputOtpSlotOptions = {}): string => {
  const { active = false, disabled = false, invalid = false } = options;

  return cx(
    [
      inputOtpStyles.slot,
      active && inputOtpStyles.slotActive,
      invalid && inputOtpStyles.slotInvalid,
      disabled && inputOtpStyles.disabled,
    ],
    options
  );
};

/** Visual separator between OTP slot groups (e.g. `—`). */
export const inputOtpSeparator = (options: InputOtpPartOptions = {}): string =>
  cx([inputOtpStyles.separator], options);

/** Blinking fake caret inside an active empty `inputOtpSlot()`. */
export const inputOtpCaret = (options: InputOtpPartOptions = {}): string =>
  cx([inputOtpStyles.caret], options);
