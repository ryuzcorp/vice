import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts } from "./tokens.stylex.js";

export interface LabelRecipeOptions extends CoatxExtraOptions {
  disabled?: boolean;
  invalid?: boolean;
}

const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";
const INVALID = ":is(:user-invalid, [aria-invalid=true], [data-invalid])";

export const labelStyles = stylex.create({
  base: {
    alignItems: "center",
    color: {
      default: colors.foreground,
      [INVALID]: colors.destructive,
    },
    cursor: {
      default: "default",
      [DISABLED]: "not-allowed",
    },
    display: "inline-flex",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: 500,
    gap: "0.5rem",
    lineHeight: 1,
    opacity: {
      default: 1,
      [DISABLED]: 0.5,
    },
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    userSelect: "none",
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  invalid: {
    color: colors.destructive,
  },
});

/** shadcn/ui form label recipe returning `{ class, style }`. */
export const label = (options: LabelRecipeOptions = {}): string => {
  const { disabled = false, invalid = false } = options;

  return cx(
    [
      labelStyles.base,
      disabled && labelStyles.disabled,
      invalid && labelStyles.invalid,
    ],
    options
  );
};
