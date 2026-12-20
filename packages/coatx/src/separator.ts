import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors } from "./tokens.stylex.js";

export type SeparatorOrientation = "horizontal" | "vertical";

export interface SeparatorRecipeOptions extends CoatxExtraOptions {
  orientation?: SeparatorOrientation;
}

export const separatorStyles = stylex.create({
  base: {
    backgroundColor: colors.border,
    borderWidth: 0,
    flexShrink: 0,
    marginBlock: 0,
    marginInline: 0,
  },
  horizontal: {
    height: 1,
    width: "100%",
  },
  vertical: {
    alignSelf: "stretch",
    height: "auto",
    minHeight: "1rem",
    width: 1,
  },
});

/** shadcn/ui horizontal or vertical divider recipe returning `{ class, style }`. */
export const separator = (options: SeparatorRecipeOptions = {}): string => {
  const { orientation = "horizontal" } = options;

  return cx(
    [
      separatorStyles.base,
      orientation === "vertical"
        ? separatorStyles.vertical
        : separatorStyles.horizontal,
    ],
    options
  );
};
