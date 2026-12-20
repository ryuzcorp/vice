import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type SheetSide = "top" | "right" | "bottom" | "left";

export interface SheetContentOptions extends CoatxExtraOptions {
  side?: SheetSide;
}

export type SheetPartOptions = CoatxExtraOptions;

const fadeIn = stylex.keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const OPEN = ":is([open], [data-state=open], [data-open])";

export const sheetStyles = stylex.create({
  backdrop: {
    animationDuration: "200ms",
    animationName: fadeIn,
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
    transitionProperty: "transform, background-color, color, box-shadow",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: "1.75rem",
  },
  content: {
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderStyle: "solid",
    borderWidth: 0,
    boxShadow: shadows.lg,
    boxSizing: "border-box",
    color: colors.foreground,
    display: "flex",
    flexDirection: "column",
    fontFamily: fonts.sans,
    gap: "1rem",
    opacity: {
      default: 1,
      "@starting-style": 0,
      [OPEN]: 1,
    },
    outlineStyle: "none",
    overflowY: "auto",
    overscrollBehavior: "contain",
    paddingBlock: "1.5rem",
    paddingInline: "1.5rem",
    position: "fixed",
    transitionDuration: {
      default: "320ms",
      [REDUCED_MOTION]: "160ms",
    },
    transitionProperty: {
      default: "transform, opacity",
      [REDUCED_MOTION]: "opacity",
    },
    transitionTimingFunction: motion.easeDrawer,
    zIndex: 50,
  },
  description: {
    color: colors.mutedForeground,
    fontSize: "0.875rem",
    lineHeight: 1.5,
    marginBlock: 0,
  },
  footer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    marginTop: "auto",
  },
  header: {
    display: "flex",
    flexDirection: "column",
    gap: "0.375rem",
  },
  // All four sides are physical screen edges (see sideMap note); top/bottom span the full bleed.
  sideBottom: {
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    borderTopWidth: 1,
    bottom: 0,
    left: 0,
    maxHeight: "85dvh",
    paddingBottom: "calc(1.5rem + env(safe-area-inset-bottom, 0px))",
    right: 0,
    transform: {
      default: "translateY(0)",
      "@starting-style": {
        default: "translateY(100%)",
        [REDUCED_MOTION]: "translateY(0)",
      },
    },
  },
  sideLeft: {
    borderRightWidth: 1,
    bottom: 0,
    left: 0,
    maxWidth: "24rem",
    paddingBottom: "calc(1.5rem + env(safe-area-inset-bottom, 0px))",
    top: 0,
    transform: {
      default: "translateX(0)",
      "@starting-style": {
        default: "translateX(-100%)",
        [REDUCED_MOTION]: "translateX(0)",
      },
    },
    width: "75%",
  },
  sideRight: {
    borderLeftWidth: 1,
    bottom: 0,
    maxWidth: "24rem",
    paddingBottom: "calc(1.5rem + env(safe-area-inset-bottom, 0px))",
    right: 0,
    top: 0,
    transform: {
      default: "translateX(0)",
      "@starting-style": {
        default: "translateX(100%)",
        [REDUCED_MOTION]: "translateX(0)",
      },
    },
    width: "75%",
  },
  sideTop: {
    borderBottomLeftRadius: radii.lg,
    borderBottomRightRadius: radii.lg,
    borderBottomWidth: 1,
    left: 0,
    maxHeight: "85dvh",
    paddingTop: "calc(1.5rem + env(safe-area-inset-top, 0px))",
    right: 0,
    top: 0,
    transform: {
      default: "translateY(0)",
      "@starting-style": {
        default: "translateY(-100%)",
        [REDUCED_MOTION]: "translateY(0)",
      },
    },
  },
  title: {
    color: colors.foreground,
    fontSize: "1rem",
    fontWeight: 600,
    lineHeight: 1.25,
    marginBlock: 0,
  },
});

// Sheet sides are physical screen edges ("left" always means screen-left, even
// in RTL documents), so the side styles below intentionally use physical props.
const sideMap = {
  bottom: sheetStyles.sideBottom,
  left: sheetStyles.sideLeft,
  right: sheetStyles.sideRight,
  top: sheetStyles.sideTop,
} as const;

/** Dimmed backdrop behind a sheet or drawer. */
export const sheetBackdrop = (options: SheetPartOptions = {}): string =>
  cx([sheetStyles.backdrop], options);

/** Edge-anchored sheet / drawer surface (`top` | `right` | `bottom` | `left`). Sides are physical screen edges (stay put in RTL). */
export const sheetContent = (options: SheetContentOptions = {}): string => {
  const { side = "right" } = options;

  return cx([sheetStyles.content, sideMap[side]], options);
};

/** Sheet header stack. */
export const sheetHeader = (options: SheetPartOptions = {}): string =>
  cx([sheetStyles.header], options);

/** Sheet footer action area pushed to the bottom. */
export const sheetFooter = (options: SheetPartOptions = {}): string =>
  cx([sheetStyles.footer], options);

/** Sheet heading slot. */
export const sheetTitle = (options: SheetPartOptions = {}): string =>
  cx([sheetStyles.title], options);

/** Sheet description slot. */
export const sheetDescription = (options: SheetPartOptions = {}): string =>
  cx([sheetStyles.description], options);

/** Top-right dismiss button inside `sheetContent()`. */
export const sheetClose = (options: SheetPartOptions = {}): string =>
  cx([sheetStyles.close], options);
