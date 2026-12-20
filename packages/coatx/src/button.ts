import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type ButtonVariant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link";

export type ButtonSize =
  | "default"
  | "xs"
  | "sm"
  | "lg"
  | "icon"
  | "iconSm"
  | "iconLg";

export interface ButtonRecipeOptions extends CoatxExtraOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  invalid?: boolean;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const INVALID_RING = `0 0 0 3px color-mix(in oklab, ${colors.destructive} 25%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";
const INVALID = ":is(:user-invalid, [aria-invalid=true], [data-invalid])";

export const buttonStyles = stylex.create({
  base: {
    alignItems: "center",
    appearance: "none",
    borderColor: {
      default: "transparent",
      [INVALID]: colors.destructive,
    },
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
      [INVALID]: {
        default: "none",
        ":focus-visible": INVALID_RING,
      },
    },
    boxSizing: "border-box",
    cursor: {
      default: "pointer",
      ":disabled": "not-allowed",
      [DISABLED]: "not-allowed",
    },
    display: "inline-flex",
    flexShrink: 0,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: 500,
    gap: "0.5rem",
    justifyContent: "center",
    lineHeight: 1.25,
    opacity: {
      default: 1,
      ":disabled": 0.5,
      [DISABLED]: 0.5,
    },
    outlineStyle: "none",
    pointerEvents: {
      default: "auto",
      ":disabled": "none",
      [DISABLED]: "none",
    },
    textDecoration: "none",
    touchAction: "manipulation",
    transform: {
      default: "none",
      ":active": {
        default: "scale(0.97)",
        [REDUCED_MOTION]: "none",
      },
    },
    transitionDuration: "150ms",
    transitionProperty:
      "transform, background-color, border-color, color, box-shadow, opacity",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    whiteSpace: "nowrap",
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  invalid: {
    borderColor: colors.destructive,
    boxShadow: {
      default: "none",
      ":focus-visible": INVALID_RING,
    },
  },
  sizeDefault: {
    height: "2.25rem",
    paddingBlock: "0.5rem",
    paddingInline: "1rem",
  },
  sizeIcon: {
    height: "2.25rem",
    paddingBlock: 0,
    paddingInline: 0,
    width: "2.25rem",
  },
  sizeIconLg: {
    height: "2.5rem",
    paddingBlock: 0,
    paddingInline: 0,
    width: "2.5rem",
  },
  sizeIconSm: {
    height: "2rem",
    paddingBlock: 0,
    paddingInline: 0,
    width: "2rem",
  },
  sizeLg: {
    borderRadius: radii.md,
    height: "2.5rem",
    paddingBlock: "0.5rem",
    paddingInline: "1.5rem",
  },
  sizeSm: {
    borderRadius: radii.md,
    gap: "0.375rem",
    height: "2rem",
    paddingBlock: "0.25rem",
    paddingInline: "0.75rem",
  },
  sizeXs: {
    borderRadius: radii.sm,
    fontSize: "0.75rem",
    gap: "0.25rem",
    height: "1.5rem",
    paddingBlock: "0.125rem",
    paddingInline: "0.5rem",
  },
  variantDefault: {
    backgroundColor: {
      default: colors.primary,
      ":hover": {
        default: null,
        [FINE_HOVER]: `color-mix(in oklab, ${colors.primary} 90%, transparent)`,
      },
    },
    color: colors.primaryForeground,
  },
  variantDestructive: {
    backgroundColor: {
      default: colors.destructive,
      ":hover": {
        default: null,
        [FINE_HOVER]: `color-mix(in oklab, ${colors.destructive} 90%, transparent)`,
      },
    },
    boxShadow: {
      default: "none",
      ":focus-visible": INVALID_RING,
    },
    color: colors.destructiveForeground,
  },
  variantGhost: {
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
    },
    color: {
      default: colors.foreground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accentForeground,
      },
    },
  },
  variantLink: {
    backgroundColor: "transparent",
    color: colors.primary,
    height: "auto",
    paddingBlock: 0,
    paddingInline: 0,
    textDecoration: {
      default: "none",
      ":hover": {
        default: null,
        [FINE_HOVER]: "underline",
      },
    },
    textUnderlineOffset: "4px",
    transform: "none",
  },
  variantOutline: {
    backgroundColor: {
      default: colors.background,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
    },
    borderColor: colors.border,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": FOCUS_RING,
    },
    color: {
      default: colors.foreground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accentForeground,
      },
    },
  },
  variantSecondary: {
    backgroundColor: {
      default: colors.secondary,
      ":hover": {
        default: null,
        [FINE_HOVER]: `color-mix(in oklab, ${colors.secondary} 80%, transparent)`,
      },
    },
    color: colors.secondaryForeground,
  },
});

const variantMap = {
  default: buttonStyles.variantDefault,
  destructive: buttonStyles.variantDestructive,
  ghost: buttonStyles.variantGhost,
  link: buttonStyles.variantLink,
  outline: buttonStyles.variantOutline,
  secondary: buttonStyles.variantSecondary,
} as const;

const sizeMap = {
  default: buttonStyles.sizeDefault,
  icon: buttonStyles.sizeIcon,
  iconLg: buttonStyles.sizeIconLg,
  iconSm: buttonStyles.sizeIconSm,
  lg: buttonStyles.sizeLg,
  sm: buttonStyles.sizeSm,
  xs: buttonStyles.sizeXs,
} as const;

/**
 * shadcn/ui button recipe returning `{ class, style }` attributes.
 */
export const button = (options: ButtonRecipeOptions = {}): string => {
  const {
    disabled = false,
    invalid = false,
    size = "default",
    variant = "default",
  } = options;

  return cx(
    [
      buttonStyles.base,
      variantMap[variant],
      variant === "link" ? null : sizeMap[size],
      disabled && buttonStyles.disabled,
      invalid && buttonStyles.invalid,
    ],
    options
  );
};
