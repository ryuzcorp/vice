import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, radii } from "./tokens.stylex.js";

export type AlertVariant =
  | "default"
  | "destructive"
  | "success"
  | "warning"
  | "info";

export interface AlertRecipeOptions extends CoatxExtraOptions {
  variant?: AlertVariant;
}

export type AlertPartOptions = CoatxExtraOptions;

export const alertStyles = stylex.create({
  base: {
    alignItems: "start",
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderStyle: "solid",
    borderWidth: 1,
    boxSizing: "border-box",
    color: colors.cardForeground,
    columnGap: "0.75rem",
    display: "grid",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    gridTemplateColumns: "auto 1fr",
    lineHeight: 1.5,
    paddingBlock: "0.75rem",
    paddingInline: "1rem",
    position: "relative",
    rowGap: "0.25rem",
    width: "100%",
  },
  description: {
    color: colors.mutedForeground,
    fontSize: "0.875rem",
    gridColumnStart: "2",
    lineHeight: 1.5,
    marginBlock: 0,
  },
  title: {
    fontWeight: 500,
    gridColumnStart: "2",
    letterSpacing: "-0.01em",
    lineHeight: 1.25,
    marginBlock: 0,
    minHeight: "1rem",
  },
  variantDestructive: {
    borderColor: `color-mix(in oklab, ${colors.destructive} 50%, transparent)`,
    color: colors.destructive,
  },
  variantInfo: {
    borderColor: `color-mix(in oklab, ${colors.info} 50%, transparent)`,
    color: colors.info,
  },
  variantSuccess: {
    borderColor: `color-mix(in oklab, ${colors.success} 50%, transparent)`,
    color: colors.success,
  },
  variantWarning: {
    borderColor: `color-mix(in oklab, ${colors.warning} 50%, transparent)`,
    color: colors.warning,
  },
});

const variantMap = {
  default: undefined,
  destructive: alertStyles.variantDestructive,
  info: alertStyles.variantInfo,
  success: alertStyles.variantSuccess,
  warning: alertStyles.variantWarning,
} as const;

/** shadcn/ui callout alert box recipe. */
export const alert = (options: AlertRecipeOptions = {}): string => {
  const { variant = "default" } = options;

  return cx([alertStyles.base, variantMap[variant]], options);
};

/** Alert heading slot. */
export const alertTitle = (options: AlertPartOptions = {}): string =>
  cx([alertStyles.title], options);

/** Alert body copy slot. */
export const alertDescription = (options: AlertPartOptions = {}): string =>
  cx([alertStyles.description], options);
