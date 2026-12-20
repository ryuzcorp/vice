import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { label } from "./label.js";
import type { LabelRecipeOptions } from "./label.js";
import { colors, fonts } from "./tokens.stylex.js";

export type FieldPartOptions = CoatxExtraOptions;

export const fieldStyles = stylex.create({
  description: {
    color: colors.mutedForeground,
    fontFamily: fonts.sans,
    fontSize: "0.8125rem",
    lineHeight: 1.45,
    marginBlock: 0,
  },
  error: {
    color: colors.destructive,
    fontFamily: fonts.sans,
    fontSize: "0.8125rem",
    fontWeight: 500,
    lineHeight: 1.45,
    marginBlock: 0,
  },
  root: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    width: "100%",
  },
});

/** Form field container stacking label, control, description, and validation error. */
export const field = (options: FieldPartOptions = {}): string =>
  cx([fieldStyles.root], options);

/** Field label recipe (delegates to `label()`). */
export const fieldLabel = (options: LabelRecipeOptions = {}): string =>
  label(options);

/** Helper text beneath a form control. */
export const fieldDescription = (options: FieldPartOptions = {}): string =>
  cx([fieldStyles.description], options);

/** Validation error message beneath a form control. */
export const fieldError = (options: FieldPartOptions = {}): string =>
  cx([fieldStyles.error], options);
