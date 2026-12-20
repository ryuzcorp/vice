import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, motion, radii, shadows } from "./tokens.stylex.js";

export type CarouselOrientation = "horizontal" | "vertical";

export interface CarouselOrientationOptions extends CoatxExtraOptions {
  orientation?: CarouselOrientation;
}

export interface CarouselDotOptions extends CoatxExtraOptions {
  active?: boolean;
}

export type CarouselPartOptions = CoatxExtraOptions;

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";
const CURRENT = ":is([aria-current=page], [aria-current=true], [data-active])";

const SELECTED =
  ":is([aria-selected=true], [data-selected], [data-state=active])";

const PRESSED = ":is([aria-pressed=true], [data-state=on], [data-pressed])";

export const carouselStyles = stylex.create({
  content: {
    display: "flex",
    flexDirection: "row",
    gap: "1rem",
  },
  contentVertical: {
    flexDirection: "column",
  },
  dot: {
    appearance: "none",
    backgroundColor: {
      default: `color-mix(in oklab, ${colors.mutedForeground} 35%, transparent)`,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.mutedForeground,
      },
      [CURRENT]: colors.primary,
      [SELECTED]: colors.primary,
      [PRESSED]: colors.primary,
    },
    borderRadius: radii.full,
    borderWidth: 0,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    cursor: "pointer",
    height: "0.5rem",
    outlineStyle: "none",
    paddingBlock: 0,
    paddingInline: 0,
    touchAction: "manipulation",
    transitionDuration: "160ms",
    transitionProperty: "background-color, width, box-shadow",
    transitionTimingFunction: motion.easeOut,
    WebkitTapHighlightColor: "transparent",
    width: {
      default: "0.5rem",
      [CURRENT]: "1.25rem",
      [SELECTED]: "1.25rem",
      [PRESSED]: "1.25rem",
    },
  },
  dotActive: {
    backgroundColor: colors.primary,
    width: "1.25rem",
  },
  dots: {
    alignItems: "center",
    display: "flex",
    gap: "0.375rem",
    justifyContent: "center",
    marginTop: "0.75rem",
  },
  item: {
    boxSizing: "border-box",
    flexBasis: "100%",
    flexGrow: 0,
    flexShrink: 0,
    minWidth: 0,
    scrollSnapAlign: "start",
  },
  itemVertical: {
    minHeight: 0,
  },
  navButton: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: {
      default: colors.background,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.accent,
      },
    },
    borderColor: colors.border,
    borderRadius: radii.full,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": FOCUS_RING,
    },
    color: colors.foreground,
    cursor: {
      default: "pointer",
      ":disabled": "not-allowed",
    },
    display: "inline-flex",
    height: "2rem",
    justifyContent: "center",
    opacity: {
      default: 1,
      ":disabled": 0.45,
    },
    outlineStyle: "none",
    paddingBlock: 0,
    paddingInline: 0,
    position: "absolute",
    top: "50%",
    touchAction: "manipulation",
    transform: {
      default: "translateY(-50%) scale(1)",
      ":active": {
        default: "translateY(-50%) scale(0.95)",
        [REDUCED_MOTION]: "translateY(-50%) scale(1)",
      },
    },
    transitionDuration: "140ms",
    transitionProperty: "background-color, box-shadow, transform, opacity",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: "2rem",
    zIndex: 10,
  },
  next: {
    insetInlineEnd: "0.75rem",
  },
  previous: {
    insetInlineStart: "0.75rem",
  },
  root: {
    boxSizing: "border-box",
    position: "relative",
    width: "100%",
  },
  viewport: {
    overflowX: "auto",
    overflowY: "hidden",
    overscrollBehaviorX: "contain",
    scrollBehavior: {
      default: "smooth",
      [REDUCED_MOTION]: "auto",
    },
    scrollSnapType: "x mandatory",
    scrollbarWidth: "none",
    touchAction: "pan-y",
    width: "100%",
  },
  viewportVertical: {
    overflowX: "hidden",
    overflowY: "auto",
    overscrollBehaviorY: "contain",
    scrollSnapType: "y mandatory",
    touchAction: "pan-x",
  },
});

/** Root carousel region wrapper (`role="region"`). */
export const carousel = (options: CarouselPartOptions = {}): string =>
  cx([carouselStyles.root], options);

/** Scroll-snap viewport clipping the carousel track. */
export const carouselViewport = (
  options: CarouselOrientationOptions = {}
): string => {
  const { orientation = "horizontal" } = options;

  return cx(
    [
      carouselStyles.viewport,
      orientation === "vertical" && carouselStyles.viewportVertical,
    ],
    options
  );
};

/** Flex track holding individual `carouselItem()` slides. */
export const carouselContent = (
  options: CarouselOrientationOptions = {}
): string => {
  const { orientation = "horizontal" } = options;

  return cx(
    [
      carouselStyles.content,
      orientation === "vertical" && carouselStyles.contentVertical,
    ],
    options
  );
};

/** Individual snap-aligned slide inside `carouselContent()`. */
export const carouselItem = (
  options: CarouselOrientationOptions = {}
): string => {
  const { orientation = "horizontal" } = options;

  return cx(
    [
      carouselStyles.item,
      orientation === "vertical" && carouselStyles.itemVertical,
    ],
    options
  );
};

/** Previous-slide floating circular control button. */
export const carouselPrevious = (options: CarouselPartOptions = {}): string =>
  cx([carouselStyles.navButton, carouselStyles.previous], options);

/** Next-slide floating circular control button. */
export const carouselNext = (options: CarouselPartOptions = {}): string =>
  cx([carouselStyles.navButton, carouselStyles.next], options);

/** Row of pagination indicator dots beneath a carousel. */
export const carouselDots = (options: CarouselPartOptions = {}): string =>
  cx([carouselStyles.dots], options);

/** Individual pagination dot inside `carouselDots()`. */
export const carouselDot = (options: CarouselDotOptions = {}): string => {
  const { active = false } = options;

  return cx([carouselStyles.dot, active && carouselStyles.dotActive], options);
};
