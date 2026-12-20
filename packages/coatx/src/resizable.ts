import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, motion, radii } from "./tokens.stylex.js";

export type ResizableDirection = "horizontal" | "vertical";

export interface ResizablePanelGroupOptions extends CoatxExtraOptions {
  direction?: ResizableDirection;
}

export interface ResizableHandleOptions extends CoatxExtraOptions {
  direction?: ResizableDirection;
  dragging?: boolean;
}

export type ResizablePartOptions = CoatxExtraOptions;

const FOCUS_RING = `0 0 0 2px color-mix(in oklab, ${colors.ring} 60%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const HANDLE_ACTIVE = ":is([data-resize-handle-active])";
const DRAGGING = ":is([data-dragging])";

export const resizableStyles = stylex.create({
  group: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "row",
    height: "100%",
    width: "100%",
  },
  groupVertical: {
    flexDirection: "column",
  },
  handle: {
    alignItems: "center",
    backgroundColor: {
      default: colors.border,
      [HANDLE_ACTIVE]: colors.ring,
      [DRAGGING]: colors.ring,
      ":focus-visible": colors.ring,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.ring,
      },
    },
    boxShadow: {
      default: "none",
      [HANDLE_ACTIVE]: FOCUS_RING,
      [DRAGGING]: FOCUS_RING,
      ":focus-visible": FOCUS_RING,
    },
    cursor: "col-resize",
    display: "flex",
    flexShrink: 0,
    justifyContent: "center",
    outlineStyle: "none",
    position: "relative",
    touchAction: "none",
    transitionDuration: "140ms",
    transitionProperty: "background-color, box-shadow",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: 1,
  },
  handleDragging: {
    backgroundColor: colors.ring,
    boxShadow: FOCUS_RING,
  },
  handleGrip: {
    alignItems: "center",
    backgroundColor: colors.border,
    borderColor: colors.border,
    borderRadius: radii.xs,
    borderStyle: "solid",
    borderWidth: 1,
    color: colors.mutedForeground,
    display: "flex",
    height: "1rem",
    justifyContent: "center",
    pointerEvents: "none",
    width: "0.75rem",
    zIndex: 10,
  },
  handleGripVertical: {
    height: "0.75rem",
    width: "1rem",
  },
  handleVertical: {
    cursor: "row-resize",
    height: 1,
    width: "100%",
  },
  panel: {
    boxSizing: "border-box",
    flexBasis: 0,
    flexGrow: 1,
    minHeight: 0,
    minWidth: 0,
    overflow: "hidden",
  },
});

/** Flex container for resizable split panels (`horizontal` or `vertical`). */
export const resizablePanelGroup = (
  options: ResizablePanelGroupOptions = {}
): string => {
  const { direction = "horizontal" } = options;

  return cx(
    [
      resizableStyles.group,
      direction === "vertical" && resizableStyles.groupVertical,
    ],
    options
  );
};

/** Individual resizable pane inside `resizablePanelGroup()`. */
export const resizablePanel = (options: ResizablePartOptions = {}): string =>
  cx([resizableStyles.panel], options);

/** Draggable divider handle between two resizable panels. */
export const resizableHandle = (
  options: ResizableHandleOptions = {}
): string => {
  const { direction = "horizontal", dragging = false } = options;

  return cx(
    [
      resizableStyles.handle,
      direction === "vertical" && resizableStyles.handleVertical,
      dragging && resizableStyles.handleDragging,
    ],
    options
  );
};

/** Optional visible grip pill centered inside `resizableHandle()`. */
export const resizableHandleGrip = (
  options: ResizablePanelGroupOptions = {}
): string => {
  const { direction = "horizontal" } = options;

  return cx(
    [
      resizableStyles.handleGrip,
      direction === "vertical" && resizableStyles.handleGripVertical,
    ],
    options
  );
};
