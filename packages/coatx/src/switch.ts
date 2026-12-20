import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, motion, radii, shadows } from "./tokens.stylex.js";

export type SwitchSize = "default" | "sm";

export interface SwitchRecipeOptions extends CoatxExtraOptions {
  checked?: boolean;
  disabled?: boolean;
  size?: SwitchSize;
}

export interface SwitchThumbOptions extends CoatxExtraOptions {
  checked?: boolean;
  size?: SwitchSize;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const CHECKED =
  ":is(:checked, [aria-checked=true], [data-state=checked], [data-checked])";

const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";
const RTL = ":dir(rtl)";

export const switchStyles = stylex.create({
  checked: {
    backgroundColor: colors.primary,
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  root: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: {
      default: colors.input,
      [CHECKED]: colors.primary,
    },
    borderColor: "transparent",
    borderRadius: radii.full,
    borderStyle: "solid",
    borderWidth: 2,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": FOCUS_RING,
    },
    boxSizing: "border-box",
    cursor: {
      default: "pointer",
      ":disabled": "not-allowed",
      [DISABLED]: "not-allowed",
    },
    display: "inline-flex",
    flexShrink: 0,
    height: "1.15rem",
    opacity: {
      default: 1,
      ":disabled": 0.5,
      [DISABLED]: 0.5,
    },
    outlineStyle: "none",
    paddingBlock: 0,
    paddingInline: 0,
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    touchAction: "manipulation",
    transitionDuration: "160ms",
    transitionProperty: "background-color, border-color, box-shadow",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: "2rem",
  },
  rootSm: {
    height: "0.875rem",
    width: "1.5rem",
  },
  thumb: {
    backgroundColor: colors.background,
    borderRadius: radii.full,
    boxShadow: shadows.xs,
    display: "block",
    height: "0.875rem",
    pointerEvents: "none",
    transform: {
      default: "translateX(0)",
      [CHECKED]: {
        default: "translateX(0.85rem)",
        [RTL]: "translateX(-0.85rem)",
      },
    },
    transitionDuration: {
      default: "180ms",
      [REDUCED_MOTION]: "0ms",
    },
    transitionProperty: "transform, background-color",
    transitionTimingFunction: motion.easeInOut,
    width: "0.875rem",
  },
  thumbChecked: {
    transform: {
      default: "translateX(0.85rem)",
      [RTL]: "translateX(-0.85rem)",
    },
  },
  thumbSm: {
    height: "0.625rem",
    width: "0.625rem",
    transform: {
      default: null,
      [CHECKED]: {
        default: "translateX(0.625rem)",
        [RTL]: "translateX(-0.625rem)",
      },
    },
  },
  thumbSmChecked: {
    transform: {
      default: "translateX(0.625rem)",
      [RTL]: "translateX(-0.625rem)",
    },
  },
});

/** shadcn/ui switch track recipe. */
export const switchRoot = (options: SwitchRecipeOptions = {}): string => {
  const { checked = false, disabled = false, size = "default" } = options;

  return cx(
    [
      switchStyles.root,
      size === "sm" && switchStyles.rootSm,
      checked && switchStyles.checked,
      disabled && switchStyles.disabled,
    ],
    options
  );
};

/** Sliding thumb inside a switch track. */
export const switchThumb = (options: SwitchThumbOptions = {}): string => {
  const { checked = false, size = "default" } = options;

  const checkedTransform =
    size === "sm" ? switchStyles.thumbSmChecked : switchStyles.thumbChecked;

  return cx(
    [
      switchStyles.thumb,
      size === "sm" && switchStyles.thumbSm,
      checked && checkedTransform,
    ],
    options
  );
};
