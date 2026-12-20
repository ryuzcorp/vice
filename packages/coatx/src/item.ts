import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii } from "./tokens.stylex.js";

export type ItemVariant = "default" | "outline" | "muted";

export type ItemSize = "default" | "sm";

export type ItemMediaVariant = "default" | "icon" | "image";

export interface ItemOptions extends CoatxExtraOptions {
  variant?: ItemVariant;
  size?: ItemSize;
  interactive?: boolean;
  selected?: boolean;
  disabled?: boolean;
}

export interface ItemMediaOptions extends CoatxExtraOptions {
  variant?: ItemMediaVariant;
}

export type ItemPartOptions = CoatxExtraOptions;

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";
const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";

const SELECTED =
  ":is([aria-selected=true], [data-selected], [data-state=active])";

export const itemStyles = stylex.create({
  actions: {
    alignItems: "center",
    display: "flex",
    flexShrink: 0,
    gap: "0.5rem",
    marginInlineStart: "auto",
  },
  content: {
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    gap: "0.25rem",
    minWidth: 0,
  },
  description: {
    color: colors.mutedForeground,
    fontSize: "0.875rem",
    lineHeight: 1.45,
    marginBlock: 0,
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  group: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    width: "100%",
  },
  interactive: {
    backgroundColor: {
      default: null,
      ":hover": {
        default: null,
        [FINE_HOVER]: `color-mix(in oklab, ${colors.accent} 65%, transparent)`,
      },
    },
    cursor: "pointer",
    touchAction: "manipulation",
    transform: {
      default: "scale(1)",
      ":active": {
        default: "scale(0.99)",
        [REDUCED_MOTION]: "scale(1)",
      },
    },
    WebkitTapHighlightColor: "transparent",
  },
  media: {
    alignItems: "center",
    color: colors.foreground,
    display: "flex",
    flexShrink: 0,
    justifyContent: "center",
  },
  mediaIcon: {
    backgroundColor: colors.muted,
    borderColor: colors.border,
    borderRadius: radii.sm,
    borderStyle: "solid",
    borderWidth: 1,
    height: "2rem",
    width: "2rem",
  },
  mediaImage: {
    borderRadius: radii.sm,
    height: "2.5rem",
    overflow: "hidden",
    width: "2.5rem",
  },
  root: {
    alignItems: "center",
    backgroundColor: {
      default: "transparent",
      [SELECTED]: colors.accent,
    },
    borderColor: {
      default: "transparent",
      [SELECTED]: colors.border,
    },
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    boxSizing: "border-box",
    color: colors.foreground,
    cursor: {
      default: "default",
      [DISABLED]: "not-allowed",
    },
    display: "flex",
    fontFamily: fonts.sans,
    gap: "0.875rem",
    outlineStyle: "none",
    opacity: {
      default: 1,
      [DISABLED]: 0.5,
    },
    paddingBlock: "0.875rem",
    paddingInline: "1rem",
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    textDecoration: "none",
    transitionDuration: "140ms",
    transitionProperty: "background-color, border-color, box-shadow, transform",
    transitionTimingFunction: motion.easeOut,
    width: "100%",
  },
  selected: {
    backgroundColor: colors.accent,
    borderColor: colors.border,
  },
  separator: {
    backgroundColor: colors.border,
    borderWidth: 0,
    height: 1,
    marginBlock: 0,
    width: "100%",
  },
  sizeSm: {
    gap: "0.625rem",
    paddingBlock: "0.625rem",
    paddingInline: "0.75rem",
  },
  title: {
    color: colors.foreground,
    fontSize: "0.875rem",
    fontWeight: 500,
    lineHeight: 1.4,
    marginBlock: 0,
  },
  variantMuted: {
    backgroundColor: `color-mix(in oklab, ${colors.muted} 55%, transparent)`,
    borderColor: "transparent",
  },
  variantOutline: {
    borderColor: colors.border,
  },
});

const variantMap = {
  default: null,
  muted: itemStyles.variantMuted,
  outline: itemStyles.variantOutline,
} as const;

const mediaVariantMap = {
  default: null,
  icon: itemStyles.mediaIcon,
  image: itemStyles.mediaImage,
} as const;

/** Versatile list / media / action row (`default`, `outline`, or `muted`). */
export const item = (options: ItemOptions = {}): string => {
  const {
    disabled = false,
    interactive = false,
    selected = false,
    size = "default",
    variant = "default",
  } = options;

  return cx(
    [
      itemStyles.root,
      variantMap[variant],
      size === "sm" && itemStyles.sizeSm,
      interactive && itemStyles.interactive,
      selected && itemStyles.selected,
      disabled && itemStyles.disabled,
    ],
    options
  );
};

/** Vertical stack grouping multiple `item()` rows. */
export const itemGroup = (options: ItemPartOptions = {}): string =>
  cx([itemStyles.group], options);

/** Leading media slot (`default`, bordered `icon`, or rounded `image`). */
export const itemMedia = (options: ItemMediaOptions = {}): string => {
  const { variant = "default" } = options;

  return cx([itemStyles.media, mediaVariantMap[variant]], options);
};

/** Flexible text body column inside `item()`. */
export const itemContent = (options: ItemPartOptions = {}): string =>
  cx([itemStyles.content], options);

/** Primary title line inside `itemContent()`. */
export const itemTitle = (options: ItemPartOptions = {}): string =>
  cx([itemStyles.title], options);

/** Muted secondary description inside `itemContent()`. */
export const itemDescription = (options: ItemPartOptions = {}): string =>
  cx([itemStyles.description], options);

/** Trailing action container inside `item()`. */
export const itemActions = (options: ItemPartOptions = {}): string =>
  cx([itemStyles.actions], options);

/** Horizontal hairline separator between items inside `itemGroup()`. */
export const itemSeparator = (options: ItemPartOptions = {}): string =>
  cx([itemStyles.separator], options);
