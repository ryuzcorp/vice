import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, motion, radii } from "./tokens.stylex.js";

export type AccordionPartOptions = CoatxExtraOptions;

export interface AccordionTriggerOptions extends CoatxExtraOptions {
  open?: boolean;
  disabled?: boolean;
}

export interface AccordionContentOptions extends CoatxExtraOptions {
  open?: boolean;
}

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${colors.ring} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";

const OPEN = ":is([open], [data-state=open], [data-open])";
const EXPANDED = ":is([aria-expanded=true], [data-state=open], [data-open])";
const DISABLED = ":is(:disabled, [aria-disabled=true], [data-disabled])";

export const accordionStyles = stylex.create({
  content: {
    color: colors.foreground,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    lineHeight: 1.5,
    overflow: "hidden",
    paddingBottom: {
      default: "1rem",
      [OPEN]: "1rem",
    },
    paddingTop: 0,
  },
  contentClosed: {
    display: "none",
    paddingBottom: 0,
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.5,
    pointerEvents: "none",
  },
  header: {
    display: "flex",
    marginBlock: 0,
  },
  item: {
    borderBottomColor: {
      default: colors.border,
      [OPEN]: colors.border,
    },
    borderBottomStyle: "solid",
    borderBottomWidth: 1,
  },
  root: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
  },
  trigger: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: "transparent",
    borderColor: "transparent",
    borderRadius: radii.md,
    borderStyle: "solid",
    borderWidth: 0,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    color: {
      default: colors.foreground,
      [EXPANDED]: colors.foreground,
    },
    cursor: {
      default: "pointer",
      ":disabled": "not-allowed",
      [DISABLED]: "not-allowed",
    },
    display: "flex",
    flexGrow: 1,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    fontWeight: 500,
    gap: "1rem",
    justifyContent: "space-between",
    lineHeight: 1.4,
    opacity: {
      default: 1,
      [DISABLED]: 0.5,
    },
    outlineStyle: "none",
    paddingBlock: "1rem",
    paddingInline: 0,
    pointerEvents: {
      default: "auto",
      [DISABLED]: "none",
    },
    textAlign: "start",
    textDecoration: {
      default: "none",
      ":hover": {
        default: null,
        [FINE_HOVER]: "underline",
      },
    },
    touchAction: "manipulation",
    transitionDuration: "150ms",
    transitionProperty: "color, box-shadow",
    transitionTimingFunction: motion.easeOut,
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    width: "100%",
  },
  triggerOpen: {
    color: colors.foreground,
  },
});

/** Root accordion / collapsible container. */
export const accordion = (options: AccordionPartOptions = {}): string =>
  cx([accordionStyles.root], options);

/** Individual bordered accordion item wrapper. */
export const accordionItem = (options: AccordionPartOptions = {}): string =>
  cx([accordionStyles.item], options);

/** Heading wrapper around `accordionTrigger()`. */
export const accordionHeader = (options: AccordionPartOptions = {}): string =>
  cx([accordionStyles.header], options);

/** Expand / collapse trigger button recipe. */
export const accordionTrigger = (
  options: AccordionTriggerOptions = {}
): string => {
  const { disabled = false, open = false } = options;

  return cx(
    [
      accordionStyles.trigger,
      open && accordionStyles.triggerOpen,
      disabled && accordionStyles.disabled,
    ],
    options
  );
};

/** Expandable content panel (also fits `Collapsible`). */
export const accordionContent = (
  options: AccordionContentOptions = {}
): string => {
  const { open = true } = options;

  return cx(
    [accordionStyles.content, !open && accordionStyles.contentClosed],
    options
  );
};
