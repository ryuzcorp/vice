import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii, shadows } from "./tokens.stylex.js";

export type TabsOrientation = "horizontal" | "vertical";

export type TabsListVariant = "default" | "line";

export interface TabsOptions extends CoatxExtraOptions {
  orientation?: TabsOrientation;
}

export interface TabsListOptions extends CoatxExtraOptions {
  variant?: TabsListVariant;
}

export interface TabsTabOptions extends CoatxExtraOptions {
  selected?: boolean;
  disabled?: boolean;
  variant?: TabsListVariant;
}

export type TabsPanelOptions = CoatxExtraOptions;

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";

const SELECTED =
  ":is([aria-selected=true], [data-selected], [data-state=active])";

const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";

export const tabsStyles = stylex.create({
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  listDefault: {
    alignItems: "center",
    backgroundColor: colors.muted,
    borderRadius: radii.md,
    boxSizing: "border-box",
    color: colors.mutedForeground,
    display: "inline-flex",
    gap: "0.1875rem",
    paddingBlock: "0.1875rem",
    paddingInline: "0.1875rem",
    width: "fit-content",
  },
  listLine: {
    alignItems: "center",
    backgroundColor: "transparent",
    borderBottomColor: colors.border,
    borderBottomStyle: "solid",
    borderBottomWidth: 1,
    boxSizing: "border-box",
    display: "inline-flex",
    gap: "0.25rem",
    width: "100%",
  },
  panel: {
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    color: colors.foreground,
    flexGrow: 1,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    outlineStyle: "none",
  },
  root: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  rootVertical: {
    flexDirection: "row",
    gap: "1rem",
  },
  tab: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: {
      default: "transparent",
      [SELECTED]: colors.background,
    },
    borderColor: {
      default: "transparent",
      [SELECTED]: colors.border,
    },
    borderRadius: radii.sm,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
      [SELECTED]: shadows.xs,
    },
    boxSizing: "border-box",
    color: {
      default: colors.mutedForeground,
      ":hover": {
        default: null,
        [FINE_HOVER]: colors.foreground,
      },
      [SELECTED]: colors.foreground,
    },
    cursor: {
      default: "pointer",
      ":disabled": "not-allowed",
      [DISABLED]: "not-allowed",
    },
    display: "inline-flex",
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: 500,
    gap: "0.375rem",
    height: "1.875rem",
    justifyContent: "center",
    lineHeight: 1.25,
    opacity: {
      default: 1,
      ":disabled": 0.5,
      [DISABLED]: 0.5,
    },
    outlineStyle: "none",
    paddingBlock: "0.25rem",
    paddingInline: "0.625rem",
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    touchAction: "manipulation",
    transitionDuration: "150ms",
    transitionProperty: "background-color, border-color, color, box-shadow",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    whiteSpace: "nowrap",
  },
  // Zeroed side borders are symmetric; the selected underline uses borderBottomColor.
  tabLine: {
    backgroundColor: {
      default: "transparent",
      [SELECTED]: "transparent",
    },
    borderBottomColor: {
      default: "transparent",
      [SELECTED]: colors.foreground,
    },
    borderBottomStyle: "solid",
    borderBottomWidth: 2,
    borderColor: {
      default: "transparent",
      [SELECTED]: "transparent",
    },
    borderLeftWidth: 0,
    borderRadius: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
      [SELECTED]: {
        default: "none",
        ":focus-visible": FOCUS_RING,
      },
    },
    height: "2.25rem",
    marginBottom: -1,
    paddingInline: "0.75rem",
  },
  tabLineSelected: {
    borderBottomColor: colors.foreground,
    color: colors.foreground,
  },
  tabSelected: {
    backgroundColor: colors.background,
    borderColor: colors.border,
    boxShadow: {
      default: shadows.xs,
      ":focus-visible": FOCUS_RING,
    },
    color: colors.foreground,
  },
});

/** Root tabs layout container. */
export const tabs = (options: TabsOptions = {}): string => {
  const { orientation = "horizontal" } = options;

  return cx(
    [tabsStyles.root, orientation === "vertical" && tabsStyles.rootVertical],
    options
  );
};

/** Tablist track (`default` pill tray or `line` underline bar). */
export const tabsList = (options: TabsListOptions = {}): string => {
  const { variant = "default" } = options;

  return cx(
    [variant === "line" ? tabsStyles.listLine : tabsStyles.listDefault],
    options
  );
};

/** Tab trigger button; pass `selected: state.selected` from `@ilha/ui-sdk`. */
export const tabsTab = (options: TabsTabOptions = {}): string => {
  const { disabled = false, selected = false, variant = "default" } = options;

  const selectedStyle =
    variant === "line" ? tabsStyles.tabLineSelected : tabsStyles.tabSelected;

  return cx(
    [
      tabsStyles.tab,
      variant === "line" && tabsStyles.tabLine,
      selected && selectedStyle,
      disabled && tabsStyles.disabled,
    ],
    options
  );
};

/** Tab panel container. */
export const tabsPanel = (options: TabsPanelOptions = {}): string =>
  cx([tabsStyles.panel], options);
