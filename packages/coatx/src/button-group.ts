import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, radii } from "./tokens.stylex.js";

export type ButtonGroupOrientation = "horizontal" | "vertical";

export interface ButtonGroupOptions extends CoatxExtraOptions {
  orientation?: ButtonGroupOrientation;
}

export type ButtonGroupPartOptions = CoatxExtraOptions;

const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";

export const buttonGroupStyles = stylex.create({
  root: {
    alignItems: "stretch",
    borderRadius: radii.md,
    boxSizing: "border-box",
    display: "inline-flex",
    flexDirection: "row",
    gap: 1,
    isolation: "isolate",
    opacity: {
      default: 1,
      [DISABLED]: 0.5,
    },
    width: "fit-content",
  },
  rootVertical: {
    flexDirection: "column",
  },
  separator: {
    alignSelf: "stretch",
    backgroundColor: colors.input,
    flexShrink: 0,
    width: 1,
  },
  separatorHorizontal: {
    height: 1,
    width: "100%",
  },
  text: {
    alignItems: "center",
    backgroundColor: colors.muted,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 1,
    boxSizing: "border-box",
    color: colors.foreground,
    display: "inline-flex",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: 500,
    gap: "0.5rem",
    paddingInline: "0.875rem",
    whiteSpace: "nowrap",
  },
});

/** Joined group container for buttons and addons. */
export const buttonGroup = (options: ButtonGroupOptions = {}): string => {
  const { orientation = "horizontal" } = options;

  return cx(
    [
      buttonGroupStyles.root,
      orientation === "vertical" && buttonGroupStyles.rootVertical,
    ],
    options
  );
};

/** Divider between controls inside `buttonGroup()`. */
export const buttonGroupSeparator = (
  options: ButtonGroupOptions = {}
): string => {
  const { orientation = "vertical" } = options;

  return cx(
    [
      buttonGroupStyles.separator,
      orientation === "horizontal" && buttonGroupStyles.separatorHorizontal,
    ],
    options
  );
};

/** Static text addon inside `buttonGroup()`. */
export const buttonGroupText = (options: ButtonGroupPartOptions = {}): string =>
  cx([buttonGroupStyles.text], options);
