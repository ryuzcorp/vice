import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type DialogSize = "sm" | "default" | "lg" | "xl";

export interface DialogContentOptions extends CoatxExtraOptions {
  size?: DialogSize;
}

export type DialogPartOptions = CoatxExtraOptions;

const fadeIn = stylex.keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

const popIn = stylex.keyframes({
  from: {
    opacity: 0,
    transform: "translate(-50%, -48%) scale(0.96)",
  },
  to: {
    opacity: 1,
    transform: "translate(-50%, -50%) scale(1)",
  },
});

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const OPEN = ":is([open], [data-state=open], [data-open])";

export const dialogStyles = stylex.create({
  backdrop: {
    animationDuration: {
      default: "180ms",
      [REDUCED_MOTION]: "0ms",
    },
    animationName: {
      default: fadeIn,
      [REDUCED_MOTION]: "none",
    },
    animationTimingFunction: motion.easeOut,
    backgroundColor: "oklch(0 0 0 / 0.5)",
    inset: 0,
    position: "fixed",
    zIndex: 50,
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
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    color: {
      default: colors.mutedForeground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accentForeground,
      },
    },
    cursor: "pointer",
    display: "inline-flex",
    height: "1.75rem",
    justifyContent: "center",
    opacity: {
      default: 0.75,
      ":hover": {
        default: null,
        [FINE_HOVER]: 1,
      },
    },
    outlineStyle: "none",
    paddingBlock: 0,
    paddingInline: 0,
    position: "absolute",
    insetInlineEnd: "1rem",
    top: "1rem",
    touchAction: "manipulation",
    transform: {
      default: "none",
      ":active": {
        default: "scale(0.95)",
        [REDUCED_MOTION]: "none",
      },
    },
    transitionDuration: "140ms",
    transitionProperty:
      "transform, background-color, color, opacity, box-shadow",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: "1.75rem",
  },
  content: {
    animationDuration: {
      default: "200ms",
      [REDUCED_MOTION]: "150ms",
    },
    animationName: {
      default: popIn,
      [REDUCED_MOTION]: fadeIn,
    },
    animationTimingFunction: motion.easeOut,
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: shadows.lg,
    boxSizing: "border-box",
    color: colors.foreground,
    display: "grid",
    fontFamily: fonts.sans,
    gap: "1rem",
    // Physical: pairs with translateX(-50%) to center identically in RTL.
    left: "50%",
    maxHeight: "calc(100dvh - 2rem)",
    maxWidth: "calc(100% - 2rem)",
    outlineStyle: "none",
    opacity: {
      default: 1,
      [OPEN]: 1,
    },
    overflowY: "auto",
    overscrollBehavior: "contain",
    paddingBlock: "1.5rem",
    paddingInline: "1.5rem",
    position: "fixed",
    top: "50%",
    transform: "translate(-50%, -50%)",
    transformOrigin: "center",
    width: "100%",
    zIndex: 51,
  },
  description: {
    color: colors.mutedForeground,
    fontSize: "0.875rem",
    lineHeight: 1.5,
    marginBlock: 0,
  },
  footer: {
    alignItems: "center",
    display: "flex",
    flexWrap: "wrap",
    gap: "0.5rem",
    justifyContent: "flex-end",
  },
  header: {
    display: "flex",
    flexDirection: "column",
    gap: "0.375rem",
    textAlign: "start",
  },
  sizeDefault: {
    maxWidth: "min(32rem, calc(100vw - 2rem))",
  },
  sizeLg: {
    maxWidth: "min(40rem, calc(100vw - 2rem))",
  },
  sizeSm: {
    maxWidth: "min(24rem, calc(100vw - 2rem))",
  },
  sizeXl: {
    maxWidth: "min(48rem, calc(100vw - 2rem))",
  },
  title: {
    color: colors.foreground,
    fontSize: "1.125rem",
    fontWeight: 600,
    letterSpacing: "-0.015em",
    lineHeight: 1.25,
    marginBlock: 0,
  },
});

const sizeMap = {
  default: dialogStyles.sizeDefault,
  lg: dialogStyles.sizeLg,
  sm: dialogStyles.sizeSm,
  xl: dialogStyles.sizeXl,
} as const;

/** Dimmed full-screen modal backdrop (Dialog & AlertDialog). */
export const dialogBackdrop = (options: DialogPartOptions = {}): string =>
  cx([dialogStyles.backdrop], options);

/** Centered modal dialog panel (Dialog & AlertDialog). */
export const dialogContent = (options: DialogContentOptions = {}): string => {
  const { size = "default" } = options;

  return cx([dialogStyles.content, sizeMap[size]], options);
};

/** Dialog header stack (title + description). */
export const dialogHeader = (options: DialogPartOptions = {}): string =>
  cx([dialogStyles.header], options);

/** Dialog footer action row. */
export const dialogFooter = (options: DialogPartOptions = {}): string =>
  cx([dialogStyles.footer], options);

/** Dialog heading slot. */
export const dialogTitle = (options: DialogPartOptions = {}): string =>
  cx([dialogStyles.title], options);

/** Dialog body description slot. */
export const dialogDescription = (options: DialogPartOptions = {}): string =>
  cx([dialogStyles.description], options);

/** Top-right dismiss icon button inside `dialogContent()`. */
export const dialogClose = (options: DialogPartOptions = {}): string =>
  cx([dialogStyles.close], options);
