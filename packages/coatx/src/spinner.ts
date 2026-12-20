import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { radii } from "./tokens.stylex.js";

export type SpinnerSize = "sm" | "default" | "lg";

export interface SpinnerOptions extends CoatxExtraOptions {
  size?: SpinnerSize;
}

const spin = stylex.keyframes({
  from: { transform: "rotate(0deg)" },
  to: { transform: "rotate(360deg)" },
});

const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

export const spinnerStyles = stylex.create({
  base: {
    animationDuration: {
      default: "650ms",
      [REDUCED_MOTION]: "1800ms",
    },
    animationIterationCount: "infinite",
    animationName: spin,
    animationTimingFunction: "linear",
    borderBottomColor: "currentColor",
    borderInlineEndColor: "color-mix(in oklab, currentColor 22%, transparent)",
    borderInlineStartColor:
      "color-mix(in oklab, currentColor 22%, transparent)",
    borderRadius: radii.full,
    borderStyle: "solid",
    borderTopColor: "currentColor",
    borderWidth: 2,
    boxSizing: "border-box",
    display: "inline-block",
    flexShrink: 0,
  },
  sizeDefault: {
    height: "1rem",
    width: "1rem",
  },
  sizeLg: {
    borderWidth: 2.5,
    height: "1.5rem",
    width: "1.5rem",
  },
  sizeSm: {
    borderWidth: 1.5,
    height: "0.75rem",
    width: "0.75rem",
  },
});

const sizeMap = {
  default: spinnerStyles.sizeDefault,
  lg: spinnerStyles.sizeLg,
  sm: spinnerStyles.sizeSm,
} as const;

/** Crisp fast-spinning loading indicator (gentle cadence under reduced motion). */
export const spinner = (options: SpinnerOptions = {}): string => {
  const { size = "default" } = options;

  return cx([spinnerStyles.base, sizeMap[size]], options);
};
