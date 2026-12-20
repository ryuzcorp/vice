import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, radii } from "./tokens.stylex.js";

export type EmptyMediaVariant = "default" | "icon";

export interface EmptyMediaOptions extends CoatxExtraOptions {
  variant?: EmptyMediaVariant;
}

export type EmptyPartOptions = CoatxExtraOptions;

export const emptyStyles = stylex.create({
  content: {
    alignItems: "center",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    maxWidth: "24rem",
    width: "100%",
  },
  description: {
    color: colors.mutedForeground,
    fontSize: "0.875rem",
    lineHeight: 1.5,
    marginBlock: 0,
    textWrap: "balance",
  },
  header: {
    alignItems: "center",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    maxWidth: "24rem",
    textAlign: "center",
  },
  media: {
    alignItems: "center",
    color: colors.foreground,
    display: "flex",
    flexShrink: 0,
    justifyContent: "center",
    marginBottom: "0.5rem",
  },
  mediaIcon: {
    backgroundColor: colors.muted,
    borderRadius: radii.lg,
    height: "2.5rem",
    width: "2.5rem",
  },
  root: {
    alignItems: "center",
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderStyle: "dashed",
    borderWidth: 1,
    boxSizing: "border-box",
    color: colors.foreground,
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    fontFamily: fonts.sans,
    gap: "1.5rem",
    justifyContent: "center",
    minWidth: 0,
    paddingBlock: "3rem",
    paddingInline: "1.5rem",
    textAlign: "center",
  },
  title: {
    color: colors.foreground,
    fontSize: "1.125rem",
    fontWeight: 600,
    letterSpacing: "-0.015em",
    lineHeight: 1.3,
    marginBlock: 0,
  },
});

/** Dashed empty-state container for zero-data screens and search misses. */
export const empty = (options: EmptyPartOptions = {}): string =>
  cx([emptyStyles.root], options);

/** Centered header stack inside `empty()`. */
export const emptyHeader = (options: EmptyPartOptions = {}): string =>
  cx([emptyStyles.header], options);

/** Icon or illustration badge slot (`default` or rounded `icon` tile). */
export const emptyMedia = (options: EmptyMediaOptions = {}): string => {
  const { variant = "default" } = options;

  return cx(
    [emptyStyles.media, variant === "icon" && emptyStyles.mediaIcon],
    options
  );
};

/** Empty-state headline slot. */
export const emptyTitle = (options: EmptyPartOptions = {}): string =>
  cx([emptyStyles.title], options);

/** Muted supporting description for `empty()`. */
export const emptyDescription = (options: EmptyPartOptions = {}): string =>
  cx([emptyStyles.description], options);

/** Action area beneath `emptyHeader()` (buttons, links, or quick forms). */
export const emptyContent = (options: EmptyPartOptions = {}): string =>
  cx([emptyStyles.content], options);
