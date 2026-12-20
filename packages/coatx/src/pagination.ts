import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type PaginationLinkSize = "default" | "icon";

export type PaginationPartOptions = CoatxExtraOptions;

export interface PaginationLinkOptions extends CoatxExtraOptions {
  active?: boolean;
  size?: PaginationLinkSize;
  disabled?: boolean;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";
const CURRENT = ":is([aria-current=page], [aria-current=true], [data-active])";
const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";

export const paginationStyles = stylex.create({
  content: {
    alignItems: "center",
    display: "flex",
    flexDirection: "row",
    gap: "0.25rem",
    listStyleType: "none",
    marginBlock: 0,
    marginInline: 0,
    paddingBlock: 0,
    paddingInline: 0,
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  ellipsis: {
    alignItems: "center",
    color: colors.mutedForeground,
    display: "inline-flex",
    height: "2.25rem",
    justifyContent: "center",
    width: "2.25rem",
  },
  item: {
    display: "inline-flex",
  },
  link: {
    alignItems: "center",
    backgroundColor: {
      default: "transparent",
      [CURRENT]: colors.background,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
    },
    borderColor: {
      default: "transparent",
      [CURRENT]: colors.input,
    },
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: "none",
      [CURRENT]: shadows.xs,
      ":focus-visible": FOCUS_RING,
    },
    boxSizing: "border-box",
    color: {
      default: colors.foreground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accentForeground,
      },
    },
    cursor: {
      default: "pointer",
      [DISABLED]: "not-allowed",
    },
    display: "inline-flex",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: 500,
    gap: "0.25rem",
    height: "2.25rem",
    justifyContent: "center",
    lineHeight: 1,
    outlineStyle: "none",
    opacity: {
      default: 1,
      [DISABLED]: 0.5,
    },
    paddingInline: "0.625rem",
    pointerEvents: {
      default: "auto",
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
      "transform, background-color, border-color, color, box-shadow",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    whiteSpace: "nowrap",
  },
  linkActive: {
    backgroundColor: colors.background,
    borderColor: colors.input,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": FOCUS_RING,
    },
  },
  linkIcon: {
    paddingInline: 0,
    width: "2.25rem",
  },
  root: {
    display: "flex",
    justifyContent: "center",
    marginInline: "auto",
    width: "100%",
  },
});

/** Root `<nav>` pagination landmark. */
export const pagination = (options: PaginationPartOptions = {}): string =>
  cx([paginationStyles.root], options);

/** Horizontal `<ul>` row of pagination entries. */
export const paginationContent = (
  options: PaginationPartOptions = {}
): string => cx([paginationStyles.content], options);

/** Individual `<li>` pagination slot. */
export const paginationItem = (options: PaginationPartOptions = {}): string =>
  cx([paginationStyles.item], options);

/** Page number or Previous/Next link button. */
export const paginationLink = (options: PaginationLinkOptions = {}): string => {
  const { active = false, disabled = false, size = "icon" } = options;

  return cx(
    [
      paginationStyles.link,
      size === "icon" && paginationStyles.linkIcon,
      active && paginationStyles.linkActive,
      disabled && paginationStyles.disabled,
    ],
    options
  );
};

/** Ellipsis gap indicator inside `paginationContent()`. */
export const paginationEllipsis = (
  options: PaginationPartOptions = {}
): string => cx([paginationStyles.ellipsis], options);
