import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type SidebarSide = "left" | "right";

export type SidebarVariant = "sidebar" | "floating" | "inset";

export type SidebarMenuButtonSize = "sm" | "default" | "lg";

export interface SidebarOptions extends CoatxExtraOptions {
  side?: SidebarSide;
  variant?: SidebarVariant;
  collapsed?: boolean;
}

export interface SidebarMenuButtonOptions extends CoatxExtraOptions {
  active?: boolean;
  size?: SidebarMenuButtonSize;
  disabled?: boolean;
}

export type SidebarPartOptions = CoatxExtraOptions;

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const SELECTED =
  ":is([aria-selected=true], [data-selected], [data-state=active])";

const CURRENT = ":is([aria-current=page], [aria-current=true], [data-active])";
const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";

export const sidebarStyles = stylex.create({
  content: {
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    gap: "0.5rem",
    minHeight: 0,
    overflowY: "auto",
    overscrollBehavior: "contain",
    paddingBlock: "0.5rem",
    paddingInline: "0.5rem",
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  footer: {
    borderTopColor: colors.border,
    borderTopStyle: "solid",
    borderTopWidth: 1,
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    paddingBlock: "0.75rem",
    paddingInline: "0.75rem",
  },
  group: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
    paddingBlock: "0.25rem",
    paddingInline: "0.25rem",
    position: "relative",
    width: "100%",
  },
  groupLabel: {
    alignItems: "center",
    color: colors.mutedForeground,
    display: "flex",
    fontFamily: fonts.sans,
    fontSize: "0.75rem",
    fontWeight: 500,
    height: "2rem",
    letterSpacing: "0.02em",
    paddingInline: "0.5rem",
    userSelect: "none",
  },
  header: {
    borderBottomColor: colors.border,
    borderBottomStyle: "solid",
    borderBottomWidth: 1,
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    paddingBlock: "0.75rem",
    paddingInline: "0.75rem",
  },
  inset: {
    backgroundColor: colors.background,
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    minHeight: "100%",
    minWidth: 0,
    position: "relative",
  },
  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "0.125rem",
    listStyle: "none",
    marginBlock: 0,
    marginInline: 0,
    paddingBlock: 0,
    paddingInline: 0,
    width: "100%",
  },
  menuBadge: {
    alignItems: "center",
    borderRadius: radii.sm,
    color: colors.mutedForeground,
    display: "inline-flex",
    fontFamily: fonts.sans,
    fontSize: "0.75rem",
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
    height: "1.25rem",
    justifyContent: "center",
    marginInlineStart: "auto",
    minWidth: "1.25rem",
    paddingInline: "0.25rem",
    pointerEvents: "none",
    userSelect: "none",
  },
  menuButton: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: {
      default: "transparent",
      ":focus-visible": colors.accent,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
      [SELECTED]: colors.accent,
      [CURRENT]: colors.accent,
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
      [SELECTED]: colors.accentForeground,
      [CURRENT]: colors.accentForeground,
    },
    cursor: {
      default: "pointer",
      ":disabled": "not-allowed",
      [DISABLED]: "not-allowed",
    },
    display: "flex",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: {
      default: 400,
      [SELECTED]: 500,
      [CURRENT]: 500,
    },
    gap: "0.5rem",
    height: "2rem",
    lineHeight: 1.35,
    opacity: {
      default: 1,
      [DISABLED]: 0.5,
    },
    outlineStyle: "none",
    overflow: "hidden",
    paddingBlock: "0.375rem",
    paddingInline: "0.5rem",
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    textAlign: "start",
    textDecoration: "none",
    textOverflow: "ellipsis",
    touchAction: "manipulation",
    transform: {
      default: "scale(1)",
      ":active": {
        default: "scale(0.985)",
        [REDUCED_MOTION]: "scale(1)",
      },
    },
    transitionDuration: "140ms",
    transitionProperty: "background-color, color, box-shadow, transform",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    whiteSpace: "nowrap",
    width: "100%",
  },
  menuButtonActive: {
    backgroundColor: colors.accent,
    color: colors.accentForeground,
    fontWeight: 500,
  },
  menuButtonLg: {
    height: "2.75rem",
    paddingBlock: "0.5rem",
    paddingInline: "0.625rem",
  },
  menuButtonSm: {
    fontSize: "0.75rem",
    height: "1.75rem",
    paddingBlock: "0.25rem",
    paddingInline: "0.5rem",
  },
  menuItem: {
    position: "relative",
  },
  menuSub: {
    borderInlineStartColor: colors.border,
    borderInlineStartStyle: "solid",
    borderInlineStartWidth: 1,
    display: "flex",
    flexDirection: "column",
    gap: "0.125rem",
    listStyle: "none",
    marginBlock: "0.125rem",
    marginInline: 0,
    marginInlineStart: "0.875rem",
    paddingBlock: "0.125rem",
    paddingInline: 0,
    paddingInlineStart: "0.625rem",
  },
  provider: {
    backgroundColor: colors.background,
    boxSizing: "border-box",
    color: colors.foreground,
    display: "flex",
    fontFamily: fonts.sans,
    minHeight: "100%",
    width: "100%",
  },

  // Physical edge handle shared by both sides: the drag rail always sits at the
  // sidebar's physical right border regardless of text direction.
  rail: {
    appearance: "none",
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.border,
      },
    },
    borderWidth: 0,
    bottom: 0,
    cursor: "ew-resize",
    paddingBlock: 0,
    paddingInline: 0,
    position: "absolute",
    right: "-0.25rem",
    top: 0,
    touchAction: "manipulation",
    transitionDuration: "140ms",
    transitionProperty: "background-color",
    transitionTimingFunction: motion.easeOut,
    width: "0.5rem",
    zIndex: 20,
  },
  separator: {
    backgroundColor: colors.border,
    borderWidth: 0,
    height: 1,
    marginBlock: "0.375rem",
    marginInline: "0.5rem",
    width: "auto",
  },
  sidebar: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderStyle: "solid",
    borderWidth: 0,
    boxSizing: "border-box",
    color: colors.cardForeground,
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
    fontFamily: fonts.sans,
    position: "relative",
    transitionDuration: {
      default: "200ms",
      [REDUCED_MOTION]: "0ms",
    },
    transitionProperty: "width",
    transitionTimingFunction: motion.easeOut,
    width: "16rem",
  },
  sidebarCollapsed: {
    width: "3.25rem",
  },
  sidebarFloating: {
    borderRadius: radii.lg,
    borderWidth: 1,
    boxShadow: shadows.md,
    marginBlock: "0.5rem",
    marginInline: "0.5rem",
  },
  sidebarInset: {
    backgroundColor: colors.muted,
    borderWidth: 0,
  },
  // Physical screen sides: `side` is a screen edge, not a text-direction edge,
  // so these content-side borders intentionally stay physical in RTL documents.
  sidebarLeft: {
    borderRightWidth: 1,
  },
  sidebarRight: {
    borderLeftWidth: 1,
  },
  trigger: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: {
      default: "transparent",
      ":focus-visible": colors.accent,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
    },
    borderColor: "transparent",
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 0,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    color: colors.foreground,
    cursor: "pointer",
    display: "inline-flex",
    height: "1.75rem",
    justifyContent: "center",
    outlineStyle: "none",
    paddingBlock: 0,
    paddingInline: 0,
    touchAction: "manipulation",
    transform: {
      default: "scale(1)",
      ":active": {
        default: "scale(0.95)",
        [REDUCED_MOTION]: "scale(1)",
      },
    },
    transitionDuration: "140ms",
    transitionProperty: "background-color, color, box-shadow, transform",
    transitionTimingFunction: motion.easeOut,
    WebkitTapHighlightColor: "transparent",
    width: "1.75rem",
  },
});

const buttonSizeMap = {
  default: null,
  lg: sidebarStyles.menuButtonLg,
  sm: sidebarStyles.menuButtonSm,
} as const;

/** Layout shell wrapping a `sidebar()` and `sidebarInset()` workspace. */
export const sidebarProvider = (options: SidebarPartOptions = {}): string =>
  cx([sidebarStyles.provider], options);

/**
 * Collapsible sidebar rail container (`sidebar`, `floating`, or `inset`).
 * `side` is a physical screen edge (stays screen-left/right in RTL).
 */
export const sidebar = (options: SidebarOptions = {}): string => {
  const { collapsed = false, side = "left", variant = "sidebar" } = options;

  return cx(
    [
      sidebarStyles.sidebar,
      variant === "sidebar" &&
        (side === "right"
          ? sidebarStyles.sidebarRight
          : sidebarStyles.sidebarLeft),
      variant === "floating" && sidebarStyles.sidebarFloating,
      variant === "inset" && sidebarStyles.sidebarInset,
      collapsed && sidebarStyles.sidebarCollapsed,
    ],
    options
  );
};

/** Sticky top header region inside `sidebar()`. */
export const sidebarHeader = (options: SidebarPartOptions = {}): string =>
  cx([sidebarStyles.header], options);

/** Scrollable main navigation body inside `sidebar()`. */
export const sidebarContent = (options: SidebarPartOptions = {}): string =>
  cx([sidebarStyles.content], options);

/** Bottom footer region inside `sidebar()`. */
export const sidebarFooter = (options: SidebarPartOptions = {}): string =>
  cx([sidebarStyles.footer], options);

/** Logical group of sidebar menu items. */
export const sidebarGroup = (options: SidebarPartOptions = {}): string =>
  cx([sidebarStyles.group], options);

/** Muted section heading for a `sidebarGroup()`. */
export const sidebarGroupLabel = (options: SidebarPartOptions = {}): string =>
  cx([sidebarStyles.groupLabel], options);

/** Unordered navigation list inside a `sidebarGroup()`. */
export const sidebarMenu = (options: SidebarPartOptions = {}): string =>
  cx([sidebarStyles.menu], options);

/** Individual `<li>` entry inside `sidebarMenu()`. */
export const sidebarMenuItem = (options: SidebarPartOptions = {}): string =>
  cx([sidebarStyles.menuItem], options);

/** Interactive button or link row inside `sidebarMenuItem()`. */
export const sidebarMenuButton = (
  options: SidebarMenuButtonOptions = {}
): string => {
  const { active = false, disabled = false, size = "default" } = options;

  return cx(
    [
      sidebarStyles.menuButton,
      buttonSizeMap[size],
      active && sidebarStyles.menuButtonActive,
      disabled && sidebarStyles.disabled,
    ],
    options
  );
};

/** Trailing count or status badge aligned to the end of a sidebar menu item. */
export const sidebarMenuBadge = (options: SidebarPartOptions = {}): string =>
  cx([sidebarStyles.menuBadge], options);

/** Indented nested sub-menu list with a subtle vertical guide rule. */
export const sidebarMenuSub = (options: SidebarPartOptions = {}): string =>
  cx([sidebarStyles.menuSub], options);

/** Horizontal rule separating sidebar sections. */
export const sidebarSeparator = (options: SidebarPartOptions = {}): string =>
  cx([sidebarStyles.separator], options);

/** Edge drag/toggle rail positioned along the sidebar border. */
export const sidebarRail = (options: SidebarPartOptions = {}): string =>
  cx([sidebarStyles.rail], options);

/** Main content canvas adjacent to `sidebar()`. */
export const sidebarInset = (options: SidebarPartOptions = {}): string =>
  cx([sidebarStyles.inset], options);

/** Compact icon button for toggling the sidebar open or collapsed. */
export const sidebarTrigger = (options: SidebarPartOptions = {}): string =>
  cx([sidebarStyles.trigger], options);
