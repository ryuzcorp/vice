import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type MenuPartOptions = CoatxExtraOptions;

export interface MenuItemOptions extends CoatxExtraOptions {
  highlighted?: boolean;
  destructive?: boolean;
  inset?: boolean;
  disabled?: boolean;
}

export interface MenuCheckableItemOptions extends CoatxExtraOptions {
  highlighted?: boolean;
  disabled?: boolean;
}

export interface MenuLabelOptions extends CoatxExtraOptions {
  inset?: boolean;
}

export interface MenuSubTriggerOptions extends CoatxExtraOptions {
  highlighted?: boolean;
  open?: boolean;
  inset?: boolean;
  disabled?: boolean;
}

export interface MenubarTriggerOptions extends CoatxExtraOptions {
  active?: boolean;
}

const DESTRUCTIVE_HOVER = `color-mix(in oklab, ${colors.destructive} 12%, transparent)`;
const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const EXPANDED = ":is([aria-expanded=true], [data-state=open], [data-open])";

const CHECKED =
  ":is(:checked, [aria-checked=true], [data-state=checked], [data-checked])";

const HIGHLIGHTED = ":is([data-highlighted], [data-focus], [data-focused])";
const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";
const CURRENT = ":is([aria-current=page], [aria-current=true], [data-active])";

const SELECTED =
  ":is([aria-selected=true], [data-selected], [data-state=active])";

const PRESSED = ":is([aria-pressed=true], [data-state=on], [data-pressed])";

export const menuStyles = stylex.create({
  checkableItem: {
    alignItems: "center",
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
      [HIGHLIGHTED]: colors.accent,
    },
    borderRadius: radii.sm,
    boxSizing: "border-box",
    color: {
      default: colors.popoverForeground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accentForeground,
      },
      [HIGHLIGHTED]: colors.accentForeground,
    },
    cursor: {
      default: "default",
      [DISABLED]: "not-allowed",
    },
    display: "flex",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: {
      default: 400,
      [CHECKED]: 500,
    },
    gap: "0.5rem",
    lineHeight: 1.4,
    opacity: {
      default: 1,
      [DISABLED]: 0.5,
    },
    outlineStyle: "none",
    paddingBlock: "0.375rem",
    paddingInlineEnd: "0.5rem",
    paddingInlineStart: "2rem",
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    position: "relative",
    touchAction: "manipulation",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: "100%",
  },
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
    minWidth: "10rem",
    opacity: {
      default: 1,
      "@starting-style": 0,
    },
    outlineStyle: "none",
    overflowX: "hidden",
    overflowY: "auto",
    overscrollBehavior: "contain",
    paddingBlock: "0.25rem",
    paddingInline: "0.25rem",
    transform: {
      default: "scale(1)",
      "@starting-style": {
        default: "scale(0.96)",
        [REDUCED_MOTION]: "scale(1)",
      },
    },
    transformOrigin: "var(--transform-origin, top left)",
    transitionDuration: "150ms",
    transitionProperty: {
      default: "transform, opacity",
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
  inset: {
    paddingInlineStart: "2rem",
  },
  item: {
    alignItems: "center",
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
      [EXPANDED]: colors.accent,
      [HIGHLIGHTED]: colors.accent,
    },
    borderRadius: radii.sm,
    boxSizing: "border-box",
    color: {
      default: colors.popoverForeground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accentForeground,
      },
      [EXPANDED]: colors.accentForeground,
      [HIGHLIGHTED]: colors.accentForeground,
    },
    cursor: {
      default: "default",
      [DISABLED]: "not-allowed",
    },
    display: "flex",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    gap: "0.5rem",
    lineHeight: 1.4,
    opacity: {
      default: 1,
      [DISABLED]: 0.5,
    },
    outlineStyle: "none",
    paddingBlock: "0.375rem",
    paddingInline: "0.5rem",
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    position: "relative",
    touchAction: "manipulation",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: "100%",
  },
  itemDestructive: {
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: DESTRUCTIVE_HOVER,
      },
      [HIGHLIGHTED]: DESTRUCTIVE_HOVER,
    },
    color: {
      default: colors.destructive,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.destructive,
      },
      [HIGHLIGHTED]: colors.destructive,
    },
  },
  itemDestructiveHighlighted: {
    backgroundColor: DESTRUCTIVE_HOVER,
    color: colors.destructive,
  },
  itemHighlighted: {
    backgroundColor: colors.accent,
    color: colors.accentForeground,
  },
  label: {
    color: colors.foreground,
    fontFamily: fonts.sans,
    fontSize: "0.8125rem",
    fontWeight: 600,
    paddingBlock: "0.375rem",
    paddingInline: "0.5rem",
  },
  menubar: {
    alignItems: "center",
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: shadows.xs,
    boxSizing: "border-box",
    display: "inline-flex",
    gap: "0.25rem",
    height: "2.25rem",
    paddingBlock: "0.25rem",
    paddingInline: "0.25rem",
  },
  menubarTrigger: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
      [EXPANDED]: colors.accent,
      [CURRENT]: colors.accent,
      [SELECTED]: colors.accent,
      [PRESSED]: colors.accent,
    },
    borderColor: "transparent",
    borderRadius: radii.sm,
    borderStyle: "solid",
    borderWidth: 0,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    color: {
      default: colors.foreground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accentForeground,
      },
      [EXPANDED]: colors.accentForeground,
      [CURRENT]: colors.accentForeground,
      [SELECTED]: colors.accentForeground,
      [PRESSED]: colors.accentForeground,
    },
    cursor: "default",
    display: "inline-flex",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: 500,
    lineHeight: 1.25,
    outlineStyle: "none",
    paddingBlock: "0.25rem",
    paddingInline: "0.625rem",
    touchAction: "manipulation",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
  },
  menubarTriggerActive: {
    backgroundColor: colors.accent,
    color: colors.accentForeground,
  },
  separator: {
    backgroundColor: colors.border,
    height: 1,
    marginBlock: "0.25rem",
    marginInline: "-0.25rem",
  },
  shortcut: {
    color: colors.mutedForeground,
    fontFamily: fonts.mono,
    fontSize: "0.75rem",
    letterSpacing: "0.06em",
    marginInlineStart: "auto",
  },
});

/** Popup panel for dropdown menus, context menus, and submenus. */
export const menuContent = (options: MenuPartOptions = {}): string =>
  cx([menuStyles.content], options);

/** Action item inside a menu. */
export const menuItem = (options: MenuItemOptions = {}): string => {
  const {
    destructive = false,
    disabled = false,
    highlighted = false,
    inset = false,
  } = options;

  const highlightStyle = destructive
    ? menuStyles.itemDestructiveHighlighted
    : menuStyles.itemHighlighted;

  return cx(
    [
      menuStyles.item,
      destructive && menuStyles.itemDestructive,
      highlighted && highlightStyle,
      inset && menuStyles.inset,
      disabled && menuStyles.disabled,
    ],
    options
  );
};

/** Checkbox item inside a menu (leaves left gutter for indicator). */
export const menuCheckboxItem = (
  options: MenuCheckableItemOptions = {}
): string => {
  const { disabled = false, highlighted = false } = options;

  return cx(
    [
      menuStyles.checkableItem,
      highlighted && menuStyles.itemHighlighted,
      disabled && menuStyles.disabled,
    ],
    options
  );
};

/** Radio item inside a menu (leaves left gutter for indicator). */
export const menuRadioItem = (options: MenuCheckableItemOptions = {}): string =>
  menuCheckboxItem(options);

/** Menu section heading label. */
export const menuLabel = (options: MenuLabelOptions = {}): string => {
  const { inset = false } = options;

  return cx([menuStyles.label, inset && menuStyles.inset], options);
};

/** Horizontal menu divider. */
export const menuSeparator = (options: MenuPartOptions = {}): string =>
  cx([menuStyles.separator], options);

/** Right-aligned keyboard shortcut hint inside a menu item. */
export const menuShortcut = (options: MenuPartOptions = {}): string =>
  cx([menuStyles.shortcut], options);

/** Submenu trigger item inside a menu. */
export const menuSubTrigger = (options: MenuSubTriggerOptions = {}): string => {
  const {
    disabled = false,
    highlighted = false,
    inset = false,
    open = false,
  } = options;

  return cx(
    [
      menuStyles.item,
      (highlighted || open) && menuStyles.itemHighlighted,
      inset && menuStyles.inset,
      disabled && menuStyles.disabled,
    ],
    options
  );
};

/** Horizontal desktop-style menubar container. */
export const menubar = (options: MenuPartOptions = {}): string =>
  cx([menuStyles.menubar], options);

/** Top-level trigger button inside `menubar()`. */
export const menubarTrigger = (options: MenubarTriggerOptions = {}): string => {
  const { active = false } = options;

  return cx(
    [menuStyles.menubarTrigger, active && menuStyles.menubarTriggerActive],
    options
  );
};
