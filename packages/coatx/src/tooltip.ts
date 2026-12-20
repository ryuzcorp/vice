import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type TooltipPartOptions = CoatxExtraOptions;

const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const OPEN = ":is([open], [data-state=open], [data-open])";

export const tooltipStyles = stylex.create({
  arrow: {
    backgroundColor: colors.primary,
    height: "0.4375rem",
    // Symmetric diamond; identical in RTL.
    transform: "rotate(45deg)",
    width: "0.4375rem",
  },
  content: {
    backgroundColor: colors.primary,
    borderRadius: radii.md,
    boxShadow: shadows.sm,
    boxSizing: "border-box",
    color: colors.primaryForeground,
    fontFamily: fonts.sans,
    fontSize: "0.75rem",
    lineHeight: 1.35,
    maxWidth: "20rem",
    opacity: {
      default: 1,
      "@starting-style": 0,
      [OPEN]: 1,
    },
    paddingBlock: "0.375rem",
    paddingInline: "0.75rem",
    textWrap: "balance",
    transform: {
      default: "scale(1)",
      "@starting-style": {
        default: "scale(0.96)",
        [REDUCED_MOTION]: "scale(1)",
      },
    },
    transformOrigin: "var(--transform-origin, bottom center)",
    transitionDuration: "125ms",
    transitionProperty: {
      default: "transform, opacity",
      [REDUCED_MOTION]: "opacity",
    },
    transitionTimingFunction: motion.easeOut,
    width: "fit-content",
    zIndex: 50,
  },
});

/** Floating tooltip bubble recipe (origin-aware, 125ms ease-out). */
export const tooltipContent = (options: TooltipPartOptions = {}): string =>
  cx([tooltipStyles.content], options);

/** Tooltip pointer diamond arrow. */
export const tooltipArrow = (options: TooltipPartOptions = {}): string =>
  cx([tooltipStyles.arrow], options);
