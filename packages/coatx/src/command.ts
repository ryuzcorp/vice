import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type CommandPartOptions = CoatxExtraOptions;

export interface CommandItemOptions extends CoatxExtraOptions {
  highlighted?: boolean;
  selected?: boolean;
  disabled?: boolean;
}

const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const COARSE_POINTER = "@media (pointer: coarse)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const HIGHLIGHTED = ":is([data-highlighted], [data-focus], [data-focused])";

const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";

const fadeIn = stylex.keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

const commandPopIn = stylex.keyframes({
  from: {
    opacity: 0,
    transform: "translateX(-50%) translateY(-0.5rem) scale(0.98)",
  },
  to: {
    opacity: 1,
    transform: "translateX(-50%) translateY(0) scale(1)",
  },
});

export const commandStyles = stylex.create({
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  dialogContent: {
    animationDuration: {
      default: "200ms",
      [REDUCED_MOTION]: "150ms",
    },
    animationName: {
      default: commandPopIn,
      [REDUCED_MOTION]: fadeIn,
    },
    animationTimingFunction: motion.easeOut,
    backgroundColor: colors.popover,
    borderColor: colors.border,
    borderRadius: radii.xl,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: shadows.lg,
    boxSizing: "border-box",
    color: colors.popoverForeground,
    left: "50%",
    maxWidth: "calc(100vw - 2rem)",
    outlineStyle: "none",
    overflow: "hidden",
    paddingBlock: 0,
    paddingInline: 0,
    position: "fixed",
    top: "14vh",
    transform: "translateX(-50%)",
    transformOrigin: "top center",
    width: "min(40rem, calc(100vw - 2rem))",
    zIndex: 51,
  },
  dialogRoot: {
    backgroundColor: "transparent",
    borderRadius: 0,
    borderWidth: 0,
    boxShadow: "none",
  },
  empty: {
    color: colors.mutedForeground,
    display: {
      default: "block",
      ":empty": "none",
      ":not([data-empty])": "none",
    },
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    paddingBlock: "1.5rem",
    textAlign: "center",
  },
  group: {
    color: colors.foreground,
    overflow: "hidden",
    paddingBlock: "0.25rem",
    paddingInline: "0.25rem",
  },
  groupHeading: {
    color: colors.mutedForeground,
    fontFamily: fonts.sans,
    fontSize: "0.75rem",
    fontWeight: 500,
    paddingBlock: "0.375rem",
    paddingInline: "0.5rem",
  },
  input: {
    appearance: "none",
    backgroundColor: "transparent",
    borderStyle: "none",
    borderWidth: 0,
    boxSizing: "border-box",
    color: colors.foreground,
    display: "flex",
    flexGrow: 1,
    fontFamily: fonts.sans,
    fontSize: {
      default: "0.875rem",
      [COARSE_POINTER]: "1rem",
    },
    height: "2.5rem",
    minWidth: 0,
    outlineStyle: "none",
    paddingBlock: "0.625rem",
    paddingInline: 0,
    WebkitTapHighlightColor: "transparent",
    width: "100%",
    "::placeholder": {
      color: colors.mutedForeground,
    },
  },
  inputWrapper: {
    alignItems: "center",
    borderBottomColor: colors.border,
    borderBottomStyle: "solid",
    borderBottomWidth: 1,
    boxSizing: "border-box",
    display: "flex",
    flexShrink: 0,
    gap: "0.5rem",
    height: "2.5rem",
    paddingInline: "0.75rem",
  },
  item: {
    alignItems: "center",
    backgroundColor: {
      default: "transparent",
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
    fontWeight: 400,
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
  },
  itemHighlighted: {
    backgroundColor: colors.accent,
    color: colors.accentForeground,
  },
  list: {
    maxHeight: "18.75rem",
    overflowX: "hidden",
    overflowY: "auto",
    overscrollBehavior: "contain",
    paddingBlock: "0.25rem",
    paddingInline: "0.25rem",
    scrollPaddingBlock: "0.5rem",
  },
  root: {
    backgroundColor: colors.popover,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxSizing: "border-box",
    color: colors.popoverForeground,
    display: "flex",
    flexDirection: "column",
    fontFamily: fonts.sans,
    height: "auto",
    overflow: "hidden",
    width: "100%",
  },
  separator: {
    backgroundColor: colors.border,
    height: 1,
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

/** Root command palette / combobox panel. */
export const command = (options: CommandPartOptions = {}): string =>
  cx([commandStyles.root], options);

/** Top-anchored command palette dialog panel for nesting `commandDialogRoot()`. */
export const commandDialogContent = (
  options: CommandPartOptions = {}
): string => cx([commandStyles.dialogContent], options);

/** Borderless, radiusless command root for nesting inside `commandDialogContent()`. */
export const commandDialogRoot = (options: CommandPartOptions = {}): string =>
  cx([commandStyles.root, commandStyles.dialogRoot], options);

/** Search input bar wrapper with bottom divider. */
export const commandInputWrapper = (options: CommandPartOptions = {}): string =>
  cx([commandStyles.inputWrapper], options);

/** Borderless search input inside `commandInputWrapper()`. */
export const commandInput = (options: CommandPartOptions = {}): string =>
  cx([commandStyles.input], options);

/** Scrollable command results list. */
export const commandList = (options: CommandPartOptions = {}): string =>
  cx([commandStyles.list], options);

/** Empty state message when no command matches. */
export const commandEmpty = (options: CommandPartOptions = {}): string =>
  cx([commandStyles.empty], options);

/** Grouped section of commands. */
export const commandGroup = (options: CommandPartOptions = {}): string =>
  cx([commandStyles.group], options);

/** Heading label inside `commandGroup()`. */
export const commandGroupHeading = (options: CommandPartOptions = {}): string =>
  cx([commandStyles.groupHeading], options);

/** Individual command / combobox option row. */
export const commandItem = (options: CommandItemOptions = {}): string => {
  const { disabled = false, highlighted = false } = options;

  return cx(
    [
      commandStyles.item,
      highlighted && commandStyles.itemHighlighted,
      disabled && commandStyles.disabled,
    ],
    options
  );
};

/** Divider between command groups. */
export const commandSeparator = (options: CommandPartOptions = {}): string =>
  cx([commandStyles.separator], options);

/** Right-aligned keyboard shortcut hint inside `commandItem()`. */
export const commandShortcut = (options: CommandPartOptions = {}): string =>
  cx([commandStyles.shortcut], options);
