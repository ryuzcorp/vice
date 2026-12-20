import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type ComboboxPartOptions = CoatxExtraOptions;

export interface ComboboxItemOptions extends CoatxExtraOptions {
  highlighted?: boolean;
  selected?: boolean;
  disabled?: boolean;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const INVALID_RING = `0 0 0 3px color-mix(in oklab, ${colors.destructive} 25%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const COARSE_POINTER = "@media (pointer: coarse)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const HIGHLIGHTED = ":is([data-highlighted], [data-focus], [data-focused])";

const SELECTED =
  ":is([aria-selected=true], [data-selected], [data-state=active])";

const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";
const INVALID = ":is(:user-invalid, [aria-invalid=true], [data-invalid])";

export const comboboxStyles = stylex.create({
  chip: {
    alignItems: "center",
    backgroundColor: colors.secondary,
    borderRadius: radii.sm,
    color: colors.secondaryForeground,
    display: "inline-flex",
    fontFamily: fonts.sans,
    fontSize: "0.75rem",
    fontWeight: 500,
    gap: "0.25rem",
    height: "1.5rem",
    paddingInline: "0.5rem",
    userSelect: "none",
  },
  chipRemove: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: "transparent",
    borderStyle: "none",
    borderWidth: 0,
    color: {
      default: colors.mutedForeground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.foreground,
      },
    },
    cursor: "pointer",
    display: "inline-flex",
    height: "1rem",
    justifyContent: "center",
    outlineStyle: "none",
    paddingBlock: 0,
    paddingInline: 0,
    touchAction: "manipulation",
    WebkitTapHighlightColor: "transparent",
    width: "1rem",
  },
  chips: {
    alignItems: "center",
    backgroundColor: colors.inputBackground,
    borderColor: {
      default: colors.input,
      ":focus-within": colors.ring,
      [INVALID]: {
        default: colors.destructive,
        ":focus-within": colors.destructive,
      },
    },
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: shadows.xs,
      ":focus-within": FOCUS_RING,
      [INVALID]: {
        default: shadows.xs,
        ":focus-within": INVALID_RING,
      },
    },
    boxSizing: "border-box",
    display: "flex",
    flexWrap: "wrap",
    gap: "0.375rem",
    minHeight: "2.25rem",
    paddingBlock: "0.25rem",
    paddingInline: "0.5rem",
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
    maxHeight: "18rem",
    minWidth: "12rem",
    opacity: {
      default: 1,
      "@starting-style": 0,
    },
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
    transformOrigin: "var(--transform-origin, top center)",
    transitionDuration: "160ms",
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
  empty: {
    color: colors.mutedForeground,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    paddingBlock: "1rem",
    textAlign: "center",
  },
  group: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    appearance: "none",
    backgroundColor: "transparent",
    borderStyle: "none",
    borderWidth: 0,
    color: colors.foreground,
    flexGrow: 1,
    fontFamily: fonts.sans,
    fontSize: {
      default: "0.875rem",
      [COARSE_POINTER]: "1rem",
    },
    minWidth: "5rem",
    outlineStyle: "none",
    paddingBlock: "0.25rem",
    paddingInline: "0.25rem",
    WebkitTapHighlightColor: "transparent",
    "::placeholder": {
      color: colors.mutedForeground,
    },
  },
  item: {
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
      [SELECTED]: 500,
    },
    gap: "0.5rem",
    justifyContent: "space-between",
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
    touchAction: "manipulation",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: "100%",
  },
  itemHighlighted: {
    backgroundColor: colors.accent,
    color: colors.accentForeground,
  },
  itemSelected: {
    fontWeight: 500,
  },
  label: {
    color: colors.mutedForeground,
    fontFamily: fonts.sans,
    fontSize: "0.75rem",
    fontWeight: 500,
    paddingBlock: "0.375rem",
    paddingInline: "0.5rem",
  },
  list: {
    display: "flex",
    flexDirection: "column",
  },
  root: {
    display: "flex",
    flexDirection: "column",
    gap: "0.375rem",
    position: "relative",
    width: "100%",
  },
});

/** Root combobox wrapper. */
export const combobox = (options: ComboboxPartOptions = {}): string =>
  cx([comboboxStyles.root], options);

/** Chips + inline search input container for single or multi-select comboboxes. */
export const comboboxChips = (options: ComboboxPartOptions = {}): string =>
  cx([comboboxStyles.chips], options);

/** Selected value chip badge inside `comboboxChips()`. */
export const comboboxChip = (options: ComboboxPartOptions = {}): string =>
  cx([comboboxStyles.chip], options);

/** Dismiss button inside `comboboxChip()`. */
export const comboboxChipRemove = (options: ComboboxPartOptions = {}): string =>
  cx([comboboxStyles.chipRemove], options);

/** Inline search input inside `comboboxChips()` or a combobox header. */
export const comboboxInput = (options: ComboboxPartOptions = {}): string =>
  cx([comboboxStyles.input], options);

/** Floating combobox popup surface (origin-aware). */
export const comboboxContent = (options: ComboboxPartOptions = {}): string =>
  cx([comboboxStyles.content], options);

/** Listbox container inside `comboboxContent()`. */
export const comboboxList = (options: ComboboxPartOptions = {}): string =>
  cx([comboboxStyles.list], options);

/** Empty state message inside `comboboxContent()`. */
export const comboboxEmpty = (options: ComboboxPartOptions = {}): string =>
  cx([comboboxStyles.empty], options);

/** Grouped section inside `comboboxList()`. */
export const comboboxGroup = (options: ComboboxPartOptions = {}): string =>
  cx([comboboxStyles.group], options);

/** Group heading inside `comboboxGroup()`. */
export const comboboxLabel = (options: ComboboxPartOptions = {}): string =>
  cx([comboboxStyles.label], options);

/** Individual combobox option row. */
export const comboboxItem = (options: ComboboxItemOptions = {}): string => {
  const { disabled = false, highlighted = false, selected = false } = options;

  return cx(
    [
      comboboxStyles.item,
      highlighted && comboboxStyles.itemHighlighted,
      selected && comboboxStyles.itemSelected,
      disabled && comboboxStyles.disabled,
    ],
    options
  );
};
