import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type DrawerDirection = "bottom" | "top" | "right" | "left";

export interface DrawerContentOptions extends CoatxExtraOptions {
  direction?: DrawerDirection;
}

export type DrawerPartOptions = CoatxExtraOptions;

const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const OPEN = ":is([open], [data-state=open], [data-open])";

export const drawerStyles = stylex.create({
  backdrop: {
    backgroundColor: "oklch(0 0 0 / 0.5)",
    inset: 0,
    opacity: {
      default: 1,
      "@starting-style": 0,
    },
    position: "fixed",
    transitionDuration: "220ms",
    transitionProperty: "opacity",
    transitionTimingFunction: motion.easeOut,
    zIndex: 50,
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
    position: "fixed",
    transitionDuration: {
      default: "360ms",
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
  // All four directions are physical screen edges (see directionMap note); top/bottom span the full bleed.
  dirBottom: {
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    borderTopWidth: 1,
    bottom: 0,
    left: 0,
    maxHeight: "88dvh",
    paddingBottom: "calc(1.5rem + env(safe-area-inset-bottom, 0px))",
    paddingInline: "1.5rem",
    paddingTop: "0.75rem",
    right: 0,
    transform: {
      default: "translateY(0)",
      "@starting-style": {
        default: "translateY(100%)",
        [REDUCED_MOTION]: "translateY(0)",
      },
    },
  },
  dirLeft: {
    borderRightWidth: 1,
    bottom: 0,
    left: 0,
    maxWidth: "24rem",
    paddingBlock: "1.5rem",
    paddingBottom: "calc(1.5rem + env(safe-area-inset-bottom, 0px))",
    paddingInline: "1.5rem",
    top: 0,
    transform: {
      default: "translateX(0)",
      "@starting-style": {
        default: "translateX(-100%)",
        [REDUCED_MOTION]: "translateX(0)",
      },
    },
    width: "80%",
  },
  dirRight: {
    borderLeftWidth: 1,
    bottom: 0,
    maxWidth: "24rem",
    paddingBlock: "1.5rem",
    paddingBottom: "calc(1.5rem + env(safe-area-inset-bottom, 0px))",
    paddingInline: "1.5rem",
    right: 0,
    top: 0,
    transform: {
      default: "translateX(0)",
      "@starting-style": {
        default: "translateX(100%)",
        [REDUCED_MOTION]: "translateX(0)",
      },
    },
    width: "80%",
  },
  dirTop: {
    borderBottomLeftRadius: radii.xl,
    borderBottomRightRadius: radii.xl,
    borderBottomWidth: 1,
    left: 0,
    maxHeight: "88dvh",
    paddingBottom: "1.5rem",
    paddingInline: "1.5rem",
    paddingTop: "calc(1rem + env(safe-area-inset-top, 0px))",
    right: 0,
    transform: {
      default: "translateY(0)",
      "@starting-style": {
        default: "translateY(-100%)",
        [REDUCED_MOTION]: "translateY(0)",
      },
    },
    top: 0,
  },
  footer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    marginTop: "auto",
  },
  handle: {
    backgroundColor: colors.muted,
    borderRadius: radii.full,
    flexShrink: 0,
    height: "0.375rem",
    marginBottom: "0.25rem",
    marginInline: "auto",
    touchAction: "pan-x",
    width: "4rem",
  },
  header: {
    display: "flex",
    flexDirection: "column",
    gap: "0.375rem",
    textAlign: "center",
  },
  title: {
    color: colors.foreground,
    fontSize: "1.125rem",
    fontWeight: 600,
    lineHeight: 1.25,
    marginBlock: 0,
  },
});

// Drawer directions are physical screen edges (Vaul-style: "left" always means
// screen-left, even in RTL documents), so these intentionally use physical props.
const directionMap = {
  bottom: drawerStyles.dirBottom,
  left: drawerStyles.dirLeft,
  right: drawerStyles.dirRight,
  top: drawerStyles.dirTop,
} as const;

/** Dimmed backdrop behind a Vaul-style drawer. */
export const drawerBackdrop = (options: DrawerPartOptions = {}): string =>
  cx([drawerStyles.backdrop], options);

/** Mobile-friendly drawer panel with safe-area padding and iOS drawer curve. */
export const drawerContent = (options: DrawerContentOptions = {}): string => {
  const { direction = "bottom" } = options;

  return cx([drawerStyles.content, directionMap[direction]], options);
};

/** Centered drag-handle pill for bottom/top drawers. */
export const drawerHandle = (options: DrawerPartOptions = {}): string =>
  cx([drawerStyles.handle], options);

/** Drawer header stack. */
export const drawerHeader = (options: DrawerPartOptions = {}): string =>
  cx([drawerStyles.header], options);

/** Drawer footer action area. */
export const drawerFooter = (options: DrawerPartOptions = {}): string =>
  cx([drawerStyles.footer], options);

/** Drawer title slot. */
export const drawerTitle = (options: DrawerPartOptions = {}): string =>
  cx([drawerStyles.title], options);

/** Drawer description slot. */
export const drawerDescription = (options: DrawerPartOptions = {}): string =>
  cx([drawerStyles.description], options);
