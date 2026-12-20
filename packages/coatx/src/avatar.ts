import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, radii } from "./tokens.stylex.js";

export type AvatarSize = "sm" | "default" | "lg";

export interface AvatarRecipeOptions extends CoatxExtraOptions {
  size?: AvatarSize;
}

export type AvatarPartOptions = CoatxExtraOptions;

export const avatarStyles = stylex.create({
  fallback: {
    alignItems: "center",
    backgroundColor: colors.muted,
    borderRadius: radii.full,
    color: colors.mutedForeground,
    display: "flex",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: 500,
    height: "100%",
    justifyContent: "center",
    lineHeight: 1,
    userSelect: "none",
    width: "100%",
  },
  image: {
    aspectRatio: "1 / 1",
    display: "block",
    height: "100%",
    objectFit: "cover",
    width: "100%",
  },
  root: {
    alignItems: "center",
    borderRadius: radii.full,
    boxSizing: "border-box",
    display: "inline-flex",
    flexShrink: 0,
    justifyContent: "center",
    overflow: "hidden",
    position: "relative",
    verticalAlign: "middle",
  },
  sizeDefault: {
    height: "2rem",
    width: "2rem",
  },
  sizeLg: {
    height: "2.5rem",
    width: "2.5rem",
  },
  sizeSm: {
    height: "1.5rem",
    width: "1.5rem",
  },
});

const sizeMap = {
  default: avatarStyles.sizeDefault,
  lg: avatarStyles.sizeLg,
  sm: avatarStyles.sizeSm,
} as const;

/** shadcn/ui circular avatar frame recipe. */
export const avatar = (options: AvatarRecipeOptions = {}): string => {
  const { size = "default" } = options;

  return cx([avatarStyles.root, sizeMap[size]], options);
};

/** Avatar `<img>` element recipe. */
export const avatarImage = (options: AvatarPartOptions = {}): string =>
  cx([avatarStyles.image], options);

/** Fallback initials / icon slot inside `avatar()`. */
export const avatarFallback = (options: AvatarPartOptions = {}): string =>
  cx([avatarStyles.fallback], options);
