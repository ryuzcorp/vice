import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export interface NavigationMenuTriggerOptions extends CoatxExtraOptions {
  open?: boolean;
  disabled?: boolean;
}

export interface NavigationMenuLinkOptions extends CoatxExtraOptions {
  active?: boolean;
}

export type NavigationMenuPartOptions = CoatxExtraOptions;

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const EXPANDED = ":is([aria-expanded=true], [data-state=open], [data-open])";
const CURRENT = ":is([aria-current=page], [aria-current=true], [data-active])";
const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";

export const navigationMenuStyles = stylex.create({
  content: {
    backgroundColor: colors.popover,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: shadows.md,
    boxSizing: "border-box",
    color: colors.popoverForeground,
    fontFamily: fonts.sans,
    insetInlineStart: 0,
    opacity: {
      default: 1,
      "@starting-style": 0,
    },
    paddingBlock: "0.5rem",
    paddingInline: "0.5rem",
    position: "absolute",
    top: "calc(100% + 0.375rem)",
    transform: {
      default: "translateY(0) scale(1)",
      "@starting-style": {
        default: "translateY(-0.25rem) scale(0.98)",
        [REDUCED_MOTION]: "translateY(0) scale(1)",
      },
    },
    transformOrigin: "var(--transform-origin, top center)",
    transitionDuration: {
      default: "160ms",
      [REDUCED_MOTION]: "100ms",
    },
    transitionProperty: {
      default: "opacity, transform",
      [REDUCED_MOTION]: "opacity",
    },
    transitionTimingFunction: motion.easeOut,
    zIndex: 50,
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  indicator: {
    alignItems: "flex-end",
    display: "flex",
    height: "0.375rem",
    justifyContent: "center",
    overflow: "hidden",
    top: "100%",
    zIndex: 1,
  },
  item: {
    position: "relative",
  },
  link: {
    alignItems: "center",
    backgroundColor: {
      default: colors.background,
      ":focus-visible": colors.accent,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
      [CURRENT]: `color-mix(in oklab, ${colors.accent} 70%, transparent)`,
    },
    borderRadius: radii.sm,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    boxSizing: "border-box",
    color: {
      default: colors.foreground,
      ":focus-visible": colors.accentForeground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accentForeground,
      },
      [CURRENT]: colors.accentForeground,
    },
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: {
      default: 400,
      [CURRENT]: 500,
    },
    gap: "0.25rem",
    lineHeight: 1.4,
    outlineStyle: "none",
    paddingBlock: "0.5rem",
    paddingInline: "0.75rem",
    textDecoration: "none",
    touchAction: "manipulation",
    transitionDuration: "140ms",
    transitionProperty: "background-color, color, box-shadow",
    transitionTimingFunction: motion.easeOut,
    WebkitTapHighlightColor: "transparent",
  },
  linkActive: {
    backgroundColor: `color-mix(in oklab, ${colors.accent} 70%, transparent)`,
    color: colors.accentForeground,
    fontWeight: 500,
  },
  list: {
    alignItems: "center",
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: "0.25rem",
    justifyContent: "center",
    listStyle: "none",
    marginBlock: 0,
    marginInline: 0,
    paddingBlock: 0,
    paddingInline: 0,
  },
  root: {
    alignItems: "center",
    display: "flex",
    fontFamily: fonts.sans,
    justifyContent: "center",
    maxWidth: "max-content",
    position: "relative",
    zIndex: 10,
  },
  trigger: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: {
      default: colors.background,
      ":focus-visible": colors.accent,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
      [EXPANDED]: `color-mix(in oklab, ${colors.accent} 70%, transparent)`,
    },
    borderColor: "transparent",
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 0,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    boxSizing: "border-box",
    color: {
      default: colors.foreground,
      ":focus-visible": colors.accentForeground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accentForeground,
      },
      [EXPANDED]: colors.accentForeground,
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
    gap: "0.375rem",
    height: "2.25rem",
    justifyContent: "center",
    lineHeight: 1,
    opacity: {
      default: 1,
      [DISABLED]: 0.5,
    },
    outlineStyle: "none",
    paddingBlock: "0.5rem",
    paddingInline: "1rem",
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    touchAction: "manipulation",
    transform: {
      default: "scale(1)",
      ":active": {
        default: "scale(0.98)",
        [REDUCED_MOTION]: "scale(1)",
      },
    },
    transitionDuration: "140ms",
    transitionProperty: "background-color, color, box-shadow, transform",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    whiteSpace: "nowrap",
  },
  triggerOpen: {
    backgroundColor: `color-mix(in oklab, ${colors.accent} 70%, transparent)`,
    color: colors.accentForeground,
  },
  viewport: {
    backgroundColor: colors.popover,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: shadows.lg,
    boxSizing: "border-box",
    color: colors.popoverForeground,
    marginTop: "0.375rem",
    overflow: "hidden",
    position: "relative",
    transformOrigin: "top center",
    width: "100%",
  },
});

/** Root `<nav>` wrapper for a horizontal navigation menu. */
export const navigationMenu = (
  options: NavigationMenuPartOptions = {}
): string => cx([navigationMenuStyles.root], options);

/** Horizontal `<ul>` list of top-level navigation items. */
export const navigationMenuList = (
  options: NavigationMenuPartOptions = {}
): string => cx([navigationMenuStyles.list], options);

/** Individual `<li>` item inside `navigationMenuList()`. */
export const navigationMenuItem = (
  options: NavigationMenuPartOptions = {}
): string => cx([navigationMenuStyles.item], options);

/** Top-level trigger button that opens a navigation menu panel. */
export const navigationMenuTrigger = (
  options: NavigationMenuTriggerOptions = {}
): string => {
  const { disabled = false, open = false } = options;

  return cx(
    [
      navigationMenuStyles.trigger,
      open && navigationMenuStyles.triggerOpen,
      disabled && navigationMenuStyles.disabled,
    ],
    options
  );
};

/** Dropdown content panel revealed beneath a navigation trigger. */
export const navigationMenuContent = (
  options: NavigationMenuPartOptions = {}
): string => cx([navigationMenuStyles.content], options);

/** Anchor link slot inside a navigation menu bar or dropdown panel. */
export const navigationMenuLink = (
  options: NavigationMenuLinkOptions = {}
): string => {
  const { active = false } = options;

  return cx(
    [navigationMenuStyles.link, active && navigationMenuStyles.linkActive],
    options
  );
};

/** Shared animated viewport container for navigation menu panels. */
export const navigationMenuViewport = (
  options: NavigationMenuPartOptions = {}
): string => cx([navigationMenuStyles.viewport], options);

/** Optional pointer indicator positioned below the active trigger. */
export const navigationMenuIndicator = (
  options: NavigationMenuPartOptions = {}
): string => cx([navigationMenuStyles.indicator], options);
