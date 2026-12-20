import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type HoverCardOptions = CoatxExtraOptions;

const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const OPEN = ":is([open], [data-state=open], [data-open])";

export const hoverCardStyles = stylex.create({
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
    width: "16rem",
    zIndex: 50,
  },
});

/** Floating hover-card preview panel recipe (origin-aware). */
export const hoverCardContent = (options: HoverCardOptions = {}): string =>
  cx([hoverCardStyles.content], options);
