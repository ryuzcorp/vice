import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { radii } from "./tokens.stylex.js";

export type AspectRatioPreset =
  | "16/9"
  | "4/3"
  | "1/1"
  | "21/9"
  | "3/2"
  | "9/16";

export interface AspectRatioOptions extends CoatxExtraOptions {
  ratio?: AspectRatioPreset;
}

export type AspectRatioPartOptions = CoatxExtraOptions;

export const aspectRatioStyles = stylex.create({
  content: {
    height: "100%",
    inset: 0,
    objectFit: "cover",
    position: "absolute",
    width: "100%",
  },
  ratio16x9: {
    aspectRatio: "16 / 9",
  },
  ratio1x1: {
    aspectRatio: "1 / 1",
  },
  ratio21x9: {
    aspectRatio: "21 / 9",
  },
  ratio3x2: {
    aspectRatio: "3 / 2",
  },
  ratio4x3: {
    aspectRatio: "4 / 3",
  },
  ratio9x16: {
    aspectRatio: "9 / 16",
  },
  root: {
    borderRadius: radii.md,
    overflow: "hidden",
    position: "relative",
    width: "100%",
  },
});

const ratioMap = {
  "1/1": aspectRatioStyles.ratio1x1,
  "16/9": aspectRatioStyles.ratio16x9,
  "21/9": aspectRatioStyles.ratio21x9,
  "3/2": aspectRatioStyles.ratio3x2,
  "4/3": aspectRatioStyles.ratio4x3,
  "9/16": aspectRatioStyles.ratio9x16,
} as const;

/** Fixed-ratio media wrapper (`16/9`, `4/3`, `1/1`, `21/9`, `3/2`, `9/16`). */
export const aspectRatio = (options: AspectRatioOptions = {}): string => {
  const { ratio = "16/9" } = options;

  return cx([aspectRatioStyles.root, ratioMap[ratio]], options);
};

/** Stretched inner media slot (`<img>`, `<video>`, or `<iframe>`) inside `aspectRatio()`. */
export const aspectRatioContent = (
  options: AspectRatioPartOptions = {}
): string => cx([aspectRatioStyles.content], options);
