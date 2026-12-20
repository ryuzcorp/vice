import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, radii } from "./tokens.stylex.js";

export type ScrollbarOrientation = "vertical" | "horizontal";

export type ScrollAreaPartOptions = CoatxExtraOptions;

export interface ScrollAreaScrollbarOptions extends CoatxExtraOptions {
  orientation?: ScrollbarOrientation;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;

export const scrollAreaStyles = stylex.create({
  corner: {
    backgroundColor: "transparent",
  },
  root: {
    overflow: "hidden",
    position: "relative",
  },
  scrollbar: {
    boxSizing: "border-box",
    display: "flex",
    paddingBlock: 1,
    paddingInline: 1,
    touchAction: "none",
    transitionDuration: "150ms",
    transitionProperty: "background-color, opacity",
    userSelect: "none",
  },
  scrollbarHorizontal: {
    borderTopColor: "transparent",
    borderTopStyle: "solid",
    borderTopWidth: 1,
    flexDirection: "column",
    height: "0.625rem",
    width: "100%",
  },
  scrollbarVertical: {
    borderInlineStartColor: "transparent",
    borderInlineStartStyle: "solid",
    borderInlineStartWidth: 1,
    height: "100%",
    width: "0.625rem",
  },
  thumb: {
    backgroundColor: colors.border,
    borderRadius: radii.full,
    flexGrow: 1,
    position: "relative",
  },
  viewport: {
    borderRadius: "inherit",
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    height: "100%",
    outlineStyle: "none",
    overflow: "auto",
    overscrollBehavior: "contain",
    width: "100%",
  },
});

/** Root scroll area container. */
export const scrollArea = (options: ScrollAreaPartOptions = {}): string =>
  cx([scrollAreaStyles.root], options);

/** Scrollable viewport inside `scrollArea()`. */
export const scrollAreaViewport = (
  options: ScrollAreaPartOptions = {}
): string => cx([scrollAreaStyles.viewport], options);

/** Custom scrollbar rail (vertical or horizontal). */
export const scrollAreaScrollbar = (
  options: ScrollAreaScrollbarOptions = {}
): string => {
  const { orientation = "vertical" } = options;

  return cx(
    [
      scrollAreaStyles.scrollbar,
      orientation === "horizontal"
        ? scrollAreaStyles.scrollbarHorizontal
        : scrollAreaStyles.scrollbarVertical,
    ],
    options
  );
};

/** Draggable scrollbar thumb handle. */
export const scrollAreaThumb = (options: ScrollAreaPartOptions = {}): string =>
  cx([scrollAreaStyles.thumb], options);

/** Corner where horizontal and vertical scrollbars meet. */
export const scrollAreaCorner = (options: ScrollAreaPartOptions = {}): string =>
  cx([scrollAreaStyles.corner], options);
