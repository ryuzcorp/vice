import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, radii, shadows } from "./tokens.stylex.js";

export type CardPartOptions = CoatxExtraOptions;

export const cardStyles = stylex.create({
  action: {
    alignSelf: "start",
    gridColumnStart: "2",
    gridRowEnd: "span 2",
    gridRowStart: "1",
    justifySelf: "end",
  },
  content: {
    paddingInline: "1.5rem",
  },
  description: {
    color: colors.mutedForeground,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    lineHeight: 1.5,
    marginBlock: 0,
  },
  footer: {
    alignItems: "center",
    display: "flex",
    gap: "0.5rem",
    paddingInline: "1.5rem",
  },
  header: {
    alignItems: "start",
    display: "grid",
    gap: "0.375rem",
    gridAutoRows: "min-content",
    paddingInline: "1.5rem",
  },
  root: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.xl,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: shadows.sm,
    boxSizing: "border-box",
    color: colors.cardForeground,
    display: "flex",
    flexDirection: "column",
    fontFamily: fonts.sans,
    gap: "1.5rem",
    paddingBlock: "1.5rem",
  },
  title: {
    color: colors.cardForeground,
    fontFamily: fonts.sans,
    fontSize: "1rem",
    fontWeight: 600,
    letterSpacing: "-0.01em",
    lineHeight: 1.25,
    marginBlock: 0,
  },
});

/** shadcn/ui card surface container. */
export const card = (options: CardPartOptions = {}): string =>
  cx([cardStyles.root], options);

/** Card header grid holding title, description, and optional action slot. */
export const cardHeader = (options: CardPartOptions = {}): string =>
  cx([cardStyles.header], options);

/** Card heading typography. */
export const cardTitle = (options: CardPartOptions = {}): string =>
  cx([cardStyles.title], options);

/** Card subtitle / muted description text. */
export const cardDescription = (options: CardPartOptions = {}): string =>
  cx([cardStyles.description], options);

/** Optional top-right action slot inside `cardHeader()`. */
export const cardAction = (options: CardPartOptions = {}): string =>
  cx([cardStyles.action], options);

/** Card body padding wrapper. */
export const cardContent = (options: CardPartOptions = {}): string =>
  cx([cardStyles.content], options);

/** Card footer flex row. */
export const cardFooter = (options: CardPartOptions = {}): string =>
  cx([cardStyles.footer], options);
