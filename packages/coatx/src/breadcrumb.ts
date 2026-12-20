import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts } from "./tokens.stylex.js";

export type BreadcrumbPartOptions = CoatxExtraOptions;

const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const RTL = ":dir(rtl)";

export const breadcrumbStyles = stylex.create({
  ellipsis: {
    alignItems: "center",
    color: colors.mutedForeground,
    display: "inline-flex",
    height: "1.5rem",
    justifyContent: "center",
    width: "1.5rem",
  },
  item: {
    alignItems: "center",
    display: "inline-flex",
    gap: "0.375rem",
  },
  link: {
    color: {
      default: colors.mutedForeground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.foreground,
      },
    },
    textDecoration: "none",
    touchAction: "manipulation",
    transitionDuration: "150ms",
    transitionProperty: "color",
    WebkitTapHighlightColor: "transparent",
  },
  list: {
    alignItems: "center",
    color: colors.mutedForeground,
    display: "flex",
    flexWrap: "wrap",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    gap: "0.5rem",
    lineHeight: 1.4,
    listStyleType: "none",
    marginBlock: 0,
    marginInline: 0,
    overflowWrap: "break-word",
    paddingBlock: 0,
    paddingInline: 0,
  },
  page: {
    color: colors.foreground,
    fontWeight: 400,
  },
  root: {
    display: "block",
  },
  separator: {
    alignItems: "center",
    color: colors.mutedForeground,
    display: "inline-flex",
    transform: {
      default: "none",
      [RTL]: "scaleX(-1)",
    },
    userSelect: "none",
  },
});

/** Root `<nav aria-label="breadcrumb">` wrapper. */
export const breadcrumb = (options: BreadcrumbPartOptions = {}): string =>
  cx([breadcrumbStyles.root], options);

/** Ordered `<ol>` list of breadcrumb crumbs. */
export const breadcrumbList = (options: BreadcrumbPartOptions = {}): string =>
  cx([breadcrumbStyles.list], options);

/** Individual `<li>` crumb wrapper. */
export const breadcrumbItem = (options: BreadcrumbPartOptions = {}): string =>
  cx([breadcrumbStyles.item], options);

/** Ancestor navigation link inside `breadcrumbItem()`. */
export const breadcrumbLink = (options: BreadcrumbPartOptions = {}): string =>
  cx([breadcrumbStyles.link], options);

/** Current page crumb label (`aria-current="page"`). */
export const breadcrumbPage = (options: BreadcrumbPartOptions = {}): string =>
  cx([breadcrumbStyles.page], options);

/** Separator chevron / slash between crumbs. */
export const breadcrumbSeparator = (
  options: BreadcrumbPartOptions = {}
): string => cx([breadcrumbStyles.separator], options);

/** Collapsed breadcrumb ellipsis indicator. */
export const breadcrumbEllipsis = (
  options: BreadcrumbPartOptions = {}
): string => cx([breadcrumbStyles.ellipsis], options);
