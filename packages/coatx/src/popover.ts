import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type PopoverPartOptions = CoatxExtraOptions;

const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const OPEN = ":is([open], [data-state=open], [data-open])";

export const popoverStyles = stylex.create({
  arrow: {
    backgroundColor: colors.popover,
    borderColor: colors.border,
    borderStyle: "solid",
    borderWidth: 1,
    height: "0.5rem",
    // Symmetric diamond; identical in RTL.
    transform: "rotate(45deg)",
    width: "0.5rem",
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
    fontSize: "0.875rem",
    opacity: {
      default: 1,
      "@starting-style": 0,
      [OPEN]: 1,
    },
    outlineStyle: "none",
    paddingBlock: "1rem",
    paddingInline: "1rem",
    transform: {
      default: "scale(1)",
      "@starting-style": {
        default: "scale(0.95)",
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
    width: "18rem",
    zIndex: 50,
  },
  description: {
    color: colors.mutedForeground,
    fontSize: "0.8125rem",
    lineHeight: 1.4,
    marginBlock: 0,
  },
  title: {
    color: colors.popoverForeground,
    fontSize: "0.875rem",
    fontWeight: 600,
    lineHeight: 1.3,
    marginBlock: 0,
  },
});

/** Floating popover panel recipe (origin-aware via `--transform-origin`). */
export const popoverContent = (options: PopoverPartOptions = {}): string =>
  cx([popoverStyles.content], options);

/** Popover directional arrow tip. */
export const popoverArrow = (options: PopoverPartOptions = {}): string =>
  cx([popoverStyles.arrow], options);

/** Popover heading slot. */
export const popoverTitle = (options: PopoverPartOptions = {}): string =>
  cx([popoverStyles.title], options);

/** Popover description slot. */
export const popoverDescription = (options: PopoverPartOptions = {}): string =>
  cx([popoverStyles.description], options);
