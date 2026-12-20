import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii } from "./tokens.stylex.js";

export type ProgressPartOptions = CoatxExtraOptions;

const TRACK_BG = `color-mix(in oklab, ${colors.primary} 20%, transparent)`;
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

export const progressStyles = stylex.create({
  indicator: {
    backgroundColor: colors.primary,
    borderRadius: radii.full,
    height: "100%",
    transitionDuration: {
      default: "220ms",
      [REDUCED_MOTION]: "0ms",
    },
    transitionProperty: "transform",
    transitionTimingFunction: motion.easeOut,
    width: "100%",
  },
  label: {
    color: colors.foreground,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: 500,
    lineHeight: 1.25,
  },
  root: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    width: "100%",
  },
  track: {
    backgroundColor: TRACK_BG,
    borderRadius: radii.full,
    height: "0.5rem",
    overflow: "hidden",
    position: "relative",
    width: "100%",
  },
  value: {
    color: colors.mutedForeground,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontVariantNumeric: "tabular-nums",
    lineHeight: 1.25,
  },
});

/** Root progress wrapper (for label + value + track). */
export const progress = (options: ProgressPartOptions = {}): string =>
  cx([progressStyles.root], options);

/** Progress bar rail track. */
export const progressTrack = (options: ProgressPartOptions = {}): string =>
  cx([progressStyles.track], options);

/** Filled progress indicator inside `progressTrack()`. */
export const progressIndicator = (options: ProgressPartOptions = {}): string =>
  cx([progressStyles.indicator], options);

/** Progress bar label slot. */
export const progressLabel = (options: ProgressPartOptions = {}): string =>
  cx([progressStyles.label], options);

/** Progress bar formatted value slot. */
export const progressValue = (options: ProgressPartOptions = {}): string =>
  cx([progressStyles.value], options);
