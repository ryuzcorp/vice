import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type ToastVariant =
  | "default"
  | "success"
  | "info"
  | "warning"
  | "error"
  | "destructive"
  | "loading";

export interface ToastRegionOptions extends CoatxExtraOptions {
  expanded?: boolean;
  stacked?: boolean;
}

export interface ToastRecipeOptions extends CoatxExtraOptions {
  variant?: ToastVariant;
  stacked?: boolean;
  front?: boolean;
  expanded?: boolean;
  leaving?: boolean;
}

export type ToastPartOptions = CoatxExtraOptions;

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";
const FRONT = ":is([data-front])";

export const toastStyles = stylex.create({
  action: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.secondary,
      },
    },
    borderColor: colors.border,
    borderRadius: radii.sm,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    color: colors.foreground,
    cursor: "pointer",
    display: "inline-flex",
    flexShrink: 0,
    fontFamily: fonts.sans,
    fontSize: "0.75rem",
    fontWeight: 500,
    height: "1.75rem",
    justifyContent: "center",
    outlineStyle: "none",
    paddingInline: "0.625rem",
    touchAction: "manipulation",
    transform: {
      default: "none",
      ":active": {
        default: "scale(0.97)",
        [REDUCED_MOTION]: "none",
      },
    },
    transitionDuration: "140ms",
    transitionProperty: "transform, background-color, color, box-shadow",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
  },
  base: {
    alignItems: "center",
    backgroundColor: colors.popover,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: shadows.lg,
    boxSizing: "border-box",
    color: colors.popoverForeground,
    display: "flex",
    fontFamily: fonts.sans,
    gap: "0.75rem",
    justifyContent: "space-between",
    listStyle: "none",
    maxWidth: "24rem",
    opacity: {
      default: 1,
      "@starting-style": 0,
    },
    paddingBlock: "0.875rem",
    paddingInline: "1rem",
    pointerEvents: "auto",
    position: "relative",
    transform: {
      default: "translateY(0) scale(1)",
      "@starting-style": {
        default: "translateY(100%) scale(0.96)",
        [REDUCED_MOTION]: "translateY(0) scale(1)",
      },
    },
    transitionDuration: {
      default: "280ms",
      [REDUCED_MOTION]: "140ms",
    },
    transitionProperty: {
      default: "transform, opacity, height",
      [REDUCED_MOTION]: "opacity",
    },
    transitionTimingFunction: motion.easeOut,
    width: "100%",
  },
  close: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
    },
    borderColor: "transparent",
    borderRadius: radii.xs,
    borderStyle: "solid",
    borderWidth: 1,
    color: {
      default: colors.mutedForeground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accentForeground,
      },
    },
    cursor: "pointer",
    display: "inline-flex",
    flexShrink: 0,
    height: "1.5rem",
    justifyContent: "center",
    outlineStyle: "none",
    paddingBlock: 0,
    paddingInline: 0,
    touchAction: "manipulation",
    transform: {
      default: "none",
      ":active": {
        default: "scale(0.95)",
        [REDUCED_MOTION]: "none",
      },
    },
    transitionDuration: "140ms",
    transitionProperty: "transform, background-color, color",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: "1.5rem",
  },
  description: {
    color: colors.mutedForeground,
    fontSize: "0.8125rem",
    lineHeight: 1.4,
    marginBlock: 0,
  },
  leaving: {
    opacity: 0,
    pointerEvents: "none",
  },
  // Toasts dock at the physical bottom-right by design, and the safe-area inset
  // tracks the physical notch side, so the region keeps physical props in RTL.
  region: {
    backgroundColor: "transparent",
    borderWidth: 0,
    bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column-reverse",
    gap: "0.625rem",
    left: "auto",
    marginBlock: 0,
    marginInline: 0,
    maxWidth: "calc(100vw - 2rem)",
    outlineStyle: "none",
    overflow: "visible",
    paddingBlock: 0,
    paddingInline: 0,
    pointerEvents: "none",
    position: "fixed",
    right: "calc(1rem + env(safe-area-inset-right, 0px))",
    top: "auto",
    width: "24rem",
    zIndex: 100,
  },
  regionStacked: {
    display: "block",
    height: "var(--toast-front-height, auto)",
  },
  regionStackedExpanded: {
    height:
      "calc(var(--toast-stack-height, 0px) + (var(--toast-count, 1) - 1) * 10px)",
  },
  stacked: {
    bottom: 0,
    insetInline: 0,
    overflow: "hidden",
    position: "absolute",
    transform: {
      default:
        "translate(var(--toast-swipe-x, 0px), calc(var(--toast-index, 0) * -10px + var(--toast-swipe-y, 0px))) scale(calc(1 - var(--toast-index, 0) * 0.05))",
      "@starting-style": {
        default: "translateY(100%) scale(0.96)",
        [REDUCED_MOTION]: "translateY(0) scale(1)",
      },
    },
    zIndex: {
      default: 99,
      [FRONT]: 100,
    },
  },
  stackedCollapsedBack: {
    height: "var(--toast-front-height, auto)",
  },
  stackedExpanded: {
    transform:
      "translate(var(--toast-swipe-x, 0px), calc((var(--toast-offset, 0px) + var(--toast-index, 0) * 10px) * -1 + var(--toast-swipe-y, 0px))) scale(1)",
  },
  stackedFront: {
    zIndex: 100,
  },
  title: {
    color: "inherit",
    fontSize: "0.875rem",
    fontWeight: 600,
    lineHeight: 1.3,
    marginBlock: 0,
  },
  variantDestructive: {
    borderColor: `color-mix(in oklab, ${colors.destructive} 55%, transparent)`,
    color: colors.destructive,
  },
  variantInfo: {
    borderColor: "oklch(0.62 0.16 250 / 0.55)",
  },
  variantLoading: {
    borderColor: colors.border,
  },
  variantSuccess: {
    borderColor: "oklch(0.62 0.17 152 / 0.55)",
  },
  variantWarning: {
    borderColor: "oklch(0.75 0.17 75 / 0.65)",
  },
});

const variantMap = {
  default: undefined,
  destructive: toastStyles.variantDestructive,
  error: toastStyles.variantDestructive,
  info: toastStyles.variantInfo,
  loading: toastStyles.variantLoading,
  success: toastStyles.variantSuccess,
  warning: toastStyles.variantWarning,
} as const;

/** Fixed viewport region that stacks toast notifications (safe-area aware). */
export const toastRegion = (options: ToastRegionOptions = {}): string => {
  const { expanded = false, stacked = false } = options;

  return cx(
    [
      toastStyles.region,
      stacked && toastStyles.regionStacked,
      stacked && expanded && toastStyles.regionStackedExpanded,
    ],
    options
  );
};

/** Individual toast notification card recipe matching shadcn/ui toast types & stacking. */
export const toast = (options: ToastRecipeOptions = {}): string => {
  const {
    expanded = false,
    front = true,
    leaving = false,
    stacked = false,
    variant = "default",
  } = options;

  return cx(
    [
      toastStyles.base,
      variantMap[variant],
      stacked && toastStyles.stacked,
      stacked && front && toastStyles.stackedFront,
      stacked && !front && !expanded && toastStyles.stackedCollapsedBack,
      stacked && expanded && toastStyles.stackedExpanded,
      leaving && toastStyles.leaving,
    ],
    options
  );
};

/** Toast title slot. */
export const toastTitle = (options: ToastPartOptions = {}): string =>
  cx([toastStyles.title], options);

/** Toast description slot. */
export const toastDescription = (options: ToastPartOptions = {}): string =>
  cx([toastStyles.description], options);

/** Toast inline action button recipe. */
export const toastAction = (options: ToastPartOptions = {}): string =>
  cx([toastStyles.action], options);

/** Toast dismiss button recipe. */
export const toastClose = (options: ToastPartOptions = {}): string =>
  cx([toastStyles.close], options);
