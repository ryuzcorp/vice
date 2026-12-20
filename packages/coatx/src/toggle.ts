import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type ToggleVariant = "default" | "outline";

export type ToggleSize = "default" | "sm" | "lg";

export interface ToggleRecipeOptions extends CoatxExtraOptions {
  variant?: ToggleVariant;
  size?: ToggleSize;
  pressed?: boolean;
  disabled?: boolean;
}

export interface ToggleGroupOptions extends CoatxExtraOptions {
  orientation?: "horizontal" | "vertical";
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const PRESSED = ":is([aria-pressed=true], [data-state=on], [data-pressed])";
const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";

export const toggleStyles = stylex.create({
  base: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.muted,
      },
      [PRESSED]: colors.accent,
    },
    borderColor: "transparent",
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    boxSizing: "border-box",
    color: {
      default: colors.foreground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.mutedForeground,
      },
      [PRESSED]: colors.accentForeground,
    },
    cursor: {
      default: "pointer",
      ":disabled": "not-allowed",
      [DISABLED]: "not-allowed",
    },
    display: "inline-flex",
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
      [DISABLED]: "none",
    },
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
      "transform, background-color, border-color, color, box-shadow",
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
  group: {
    alignItems: "center",
    display: "inline-flex",
    gap: "0.25rem",
  },
  groupVertical: {
    alignItems: "stretch",
    flexDirection: "column",
  },
  pressed: {
    backgroundColor: colors.accent,
    color: colors.accentForeground,
  },
  sizeDefault: {
    height: "2.25rem",
    minWidth: "2.25rem",
    paddingInline: "0.5rem",
  },
  sizeLg: {
    height: "2.5rem",
    minWidth: "2.5rem",
    paddingInline: "0.625rem",
  },
  sizeSm: {
    height: "2rem",
    minWidth: "2rem",
    paddingInline: "0.375rem",
  },
  variantOutline: {
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
    },
    borderColor: colors.input,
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
});

const sizeMap = {
  default: toggleStyles.sizeDefault,
  lg: toggleStyles.sizeLg,
  sm: toggleStyles.sizeSm,
} as const;

/** shadcn/ui two-state toggle button recipe. */
export const toggle = (options: ToggleRecipeOptions = {}): string => {
  const {
    disabled = false,
    pressed = false,
    size = "default",
    variant = "default",
  } = options;

  return cx(
    [
      toggleStyles.base,
      variant === "outline" && toggleStyles.variantOutline,
      sizeMap[size],
      pressed && toggleStyles.pressed,
      disabled && toggleStyles.disabled,
    ],
    options
  );
};

/** Container for a group of toggles. */
export const toggleGroup = (options: ToggleGroupOptions = {}): string => {
  const { orientation = "horizontal" } = options;

  return cx(
    [
      toggleStyles.group,
      orientation === "vertical" && toggleStyles.groupVertical,
    ],
    options
  );
};
