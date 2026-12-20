import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, radii } from "./tokens.stylex.js";

export type TypographyOptions = CoatxExtraOptions;

export const typographyStyles = stylex.create({
  blockquote: {
    borderInlineStartColor: colors.border,
    borderInlineStartStyle: "solid",
    borderInlineStartWidth: 2,
    color: colors.foreground,
    fontFamily: fonts.sans,
    fontStyle: "italic",
    lineHeight: 1.6,
    marginBlock: "1.5rem",
    marginInline: 0,
    paddingInlineStart: "1.5rem",
  },
  h1: {
    color: colors.foreground,
    fontFamily: fonts.sans,
    fontSize: "2.25rem",
    fontWeight: 800,
    letterSpacing: "-0.025em",
    lineHeight: 1.15,
    marginBlock: 0,
    textWrap: "balance",
  },
  h2: {
    borderBottomColor: colors.border,
    borderBottomStyle: "solid",
    borderBottomWidth: 1,
    color: colors.foreground,
    fontFamily: fonts.sans,
    fontSize: "1.875rem",
    fontWeight: 600,
    letterSpacing: "-0.02em",
    lineHeight: 1.2,
    marginBlock: 0,
    paddingBottom: "0.5rem",
    textWrap: "balance",
  },
  h3: {
    color: colors.foreground,
    fontFamily: fonts.sans,
    fontSize: "1.5rem",
    fontWeight: 600,
    letterSpacing: "-0.015em",
    lineHeight: 1.25,
    marginBlock: 0,
  },
  h4: {
    color: colors.foreground,
    fontFamily: fonts.sans,
    fontSize: "1.25rem",
    fontWeight: 600,
    letterSpacing: "-0.01em",
    lineHeight: 1.3,
    marginBlock: 0,
  },
  inlineCode: {
    backgroundColor: colors.muted,
    borderRadius: radii.sm,
    color: colors.foreground,
    fontFamily: fonts.mono,
    fontSize: "0.875em",
    fontWeight: 600,
    paddingBlock: "0.125rem",
    paddingInline: "0.3rem",
  },
  large: {
    color: colors.foreground,
    fontFamily: fonts.sans,
    fontSize: "1.125rem",
    fontWeight: 600,
    lineHeight: 1.5,
  },
  lead: {
    color: colors.mutedForeground,
    fontFamily: fonts.sans,
    fontSize: "1.25rem",
    lineHeight: 1.5,
    marginBlock: 0,
  },
  list: {
    color: colors.foreground,
    display: "flex",
    flexDirection: "column",
    fontFamily: fonts.sans,
    fontSize: "1rem",
    gap: "0.5rem",
    lineHeight: 1.6,
    listStyleType: "disc",
    marginBlock: "1rem",
    marginInline: 0,
    paddingInlineStart: "1.5rem",
  },
  muted: {
    color: colors.mutedForeground,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    lineHeight: 1.5,
    marginBlock: 0,
  },
  p: {
    color: colors.foreground,
    fontFamily: fonts.sans,
    fontSize: "1rem",
    lineHeight: 1.75,
    marginBlock: 0,
  },
  small: {
    color: colors.foreground,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: 500,
    lineHeight: 1,
  },
});

/** Display page heading (`<h1>`). */
export const h1 = (options: TypographyOptions = {}): string =>
  cx([typographyStyles.h1], options);

/** Section heading with subtle bottom divider (`<h2>`). */
export const h2 = (options: TypographyOptions = {}): string =>
  cx([typographyStyles.h2], options);

/** Subsection heading (`<h3>`). */
export const h3 = (options: TypographyOptions = {}): string =>
  cx([typographyStyles.h3], options);

/** Minor heading (`<h4>`). */
export const h4 = (options: TypographyOptions = {}): string =>
  cx([typographyStyles.h4], options);

/** Body paragraph (`<p>`). */
export const p = (options: TypographyOptions = {}): string =>
  cx([typographyStyles.p], options);

/** Intro / summary lead paragraph. */
export const lead = (options: TypographyOptions = {}): string =>
  cx([typographyStyles.lead], options);

/** Emphasized large callout text. */
export const large = (options: TypographyOptions = {}): string =>
  cx([typographyStyles.large], options);

/** Compact medium-weight caption or meta label (`<small>`). */
export const small = (options: TypographyOptions = {}): string =>
  cx([typographyStyles.small], options);

/** Muted helper or secondary text. */
export const muted = (options: TypographyOptions = {}): string =>
  cx([typographyStyles.muted], options);

/** Indented italic quotation (`<blockquote>`). */
export const blockquote = (options: TypographyOptions = {}): string =>
  cx([typographyStyles.blockquote], options);

/** Monospace inline code chip (`<code>`). */
export const inlineCode = (options: TypographyOptions = {}): string =>
  cx([typographyStyles.inlineCode], options);

/** Bulleted prose list (`<ul>`). */
export const list = (options: TypographyOptions = {}): string =>
  cx([typographyStyles.list], options);
