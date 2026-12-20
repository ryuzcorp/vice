import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type SelectSize = "default" | "sm";

export interface SelectTriggerOptions extends CoatxExtraOptions {
  size?: SelectSize;
  invalid?: boolean;
  disabled?: boolean;
}

export interface SelectItemOptions extends CoatxExtraOptions {
  highlighted?: boolean;
  selected?: boolean;
  disabled?: boolean;
}

export interface SelectValueOptions extends CoatxExtraOptions {
  placeholder?: boolean;
}

export type SelectPartOptions = CoatxExtraOptions;

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const INVALID_RING = `0 0 0 3px color-mix(in oklab, ${colors.destructive} 25%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const HIGHLIGHTED = ":is([data-highlighted], [data-focus], [data-focused])";

const SELECTED =
  ":is([aria-selected=true], [data-selected], [data-state=active])";

const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";
const INVALID = ":is(:user-invalid, [aria-invalid=true], [data-invalid])";
const EXPANDED = ":is([aria-expanded=true], [data-state=open], [data-open])";

export const selectStyles = stylex.create({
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
    maxHeight: "20rem",
    minWidth: "8rem",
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
  group: {
    display: "flex",
    flexDirection: "column",
  },
  invalid: {
    borderColor: colors.destructive,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": INVALID_RING,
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
    lineHeight: 1.4,
    opacity: {
      default: 1,
      [DISABLED]: 0.5,
    },
    outlineStyle: "none",
    paddingBlock: "0.375rem",
    paddingInlineEnd: "2rem",
    paddingInlineStart: "0.5rem",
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
  placeholder: {
    color: colors.mutedForeground,
  },
  separator: {
    backgroundColor: colors.border,
    height: 1,
    marginBlock: "0.25rem",
    marginInline: "-0.25rem",
  },
  trigger: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: colors.inputBackground,
    borderColor: {
      default: colors.input,
      ":focus-visible": colors.ring,
      [INVALID]: {
        default: colors.destructive,
        ":focus-visible": colors.destructive,
      },
    },
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": FOCUS_RING,
      [EXPANDED]: FOCUS_RING,
      [INVALID]: {
        default: shadows.xs,
        ":focus-visible": INVALID_RING,
      },
    },
    boxSizing: "border-box",
    color: colors.foreground,
    cursor: {
      default: "pointer",
      ":disabled": "not-allowed",
      [DISABLED]: "not-allowed",
    },
    display: "inline-flex",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    gap: "0.5rem",
    height: "2.25rem",
    justifyContent: "space-between",
    lineHeight: 1.25,
    opacity: {
      default: 1,
      ":disabled": 0.5,
      [DISABLED]: 0.5,
    },
    outlineStyle: "none",
    paddingBlock: "0.5rem",
    paddingInline: "0.75rem",
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    touchAction: "manipulation",
    transform: {
      default: "none",
      ":active": {
        default: "scale(0.98)",
        [REDUCED_MOTION]: "none",
      },
    },
    transitionDuration: "150ms",
    transitionProperty: "transform, border-color, box-shadow, color",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    whiteSpace: "nowrap",
    width: "fit-content",
  },
  triggerSm: {
    fontSize: "0.8125rem",
    height: "2rem",
    paddingBlock: "0.25rem",
    paddingInline: "0.625rem",
  },
  value: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
});

/** Select trigger button recipe. */
export const selectTrigger = (options: SelectTriggerOptions = {}): string => {
  const { disabled = false, invalid = false, size = "default" } = options;

  return cx(
    [
      selectStyles.trigger,
      size === "sm" && selectStyles.triggerSm,
      disabled && selectStyles.disabled,
      invalid && selectStyles.invalid,
    ],
    options
  );
};

/** Select popup listbox panel recipe. */
export const selectContent = (options: SelectPartOptions = {}): string =>
  cx([selectStyles.content], options);

/** Individual select option recipe. */
export const selectItem = (options: SelectItemOptions = {}): string => {
  const { disabled = false, highlighted = false, selected = false } = options;

  return cx(
    [
      selectStyles.item,
      highlighted && selectStyles.itemHighlighted,
      selected && selectStyles.itemSelected,
      disabled && selectStyles.disabled,
    ],
    options
  );
};

/** Select option group wrapper. */
export const selectGroup = (options: SelectPartOptions = {}): string =>
  cx([selectStyles.group], options);

/** Select group heading label. */
export const selectLabel = (options: SelectPartOptions = {}): string =>
  cx([selectStyles.label], options);

/** Select divider line. */
export const selectSeparator = (options: SelectPartOptions = {}): string =>
  cx([selectStyles.separator], options);

/** Selected value / placeholder text slot inside `selectTrigger()`. */
export const selectValue = (options: SelectValueOptions = {}): string => {
  const { placeholder = false } = options;

  return cx(
    [selectStyles.value, placeholder && selectStyles.placeholder],
    options
  );
};
