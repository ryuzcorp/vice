import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii } from "./tokens.stylex.js";

export type BadgeVariant =
  | "default"
  | "secondary"
  | "destructive"
  | "outline"
  | "success"
  | "warning"
  | "info";

export interface BadgeRecipeOptions extends CoatxExtraOptions {
  variant?: BadgeVariant;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;

export const badgeStyles = stylex.create({
  base: {
    alignItems: "center",
    borderColor: "transparent",
    borderRadius: radii.full,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    boxSizing: "border-box",
    display: "inline-flex",
    flexShrink: 0,
    fontFamily: fonts.sans,
    fontSize: "0.75rem",
    fontWeight: 500,
    gap: "0.25rem",
    justifyContent: "center",
    lineHeight: 1.25,
    outlineStyle: "none",
    paddingBlock: "0.125rem",
    paddingInline: "0.5rem",
    transitionDuration: "150ms",
    transitionProperty: "background-color, border-color, color, box-shadow",
    transitionTimingFunction: motion.easeOut,
    whiteSpace: "nowrap",
    width: "fit-content",
  },
  variantDefault: {
    backgroundColor: colors.primary,
    color: colors.primaryForeground,
  },
  variantDestructive: {
    backgroundColor: colors.destructive,
    color: colors.destructiveForeground,
  },
  variantInfo: {
    backgroundColor: colors.info,
    color: colors.infoForeground,
  },
  variantOutline: {
    backgroundColor: "transparent",
    borderColor: colors.border,
    color: colors.foreground,
  },
  variantSecondary: {
    backgroundColor: colors.secondary,
    color: colors.secondaryForeground,
  },
  variantSuccess: {
    backgroundColor: colors.success,
    color: colors.successForeground,
  },
  variantWarning: {
    backgroundColor: colors.warning,
    color: colors.warningForeground,
  },
});

const variantMap = {
  default: badgeStyles.variantDefault,
  destructive: badgeStyles.variantDestructive,
  info: badgeStyles.variantInfo,
  outline: badgeStyles.variantOutline,
  secondary: badgeStyles.variantSecondary,
  success: badgeStyles.variantSuccess,
  warning: badgeStyles.variantWarning,
} as const;

/** shadcn/ui badge pill recipe returning a class string. */
export const badge = (options: BadgeRecipeOptions = {}): string => {
  const { variant = "default" } = options;

  return cx([badgeStyles.base, variantMap[variant]], options);
};
