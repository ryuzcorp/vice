// Landing example layout: section stacks, the hero wash, and the FAQ.
// Compiled by `@stylexjs/unplugin` (`useLayers: true`); components use the
// resolved `landingClasses` strings — `.astro` frontmatter is never
// StyleX-transformed.
import * as stylex from "@stylexjs/stylex";

import { colors } from "coatx/tokens.stylex";

const SMALL = "@media (min-width: 40rem)";

export const landingStyles = stylex.create({
  stack: {
    display: "flex",
    flexDirection: "column",
    gap: "2.5rem",
    [SMALL]: {
      gap: "3.5rem",
    },
  },
  hero: {
    display: "flex",
    flexDirection: "column",
    gap: "1.25rem",
    overflow: "hidden",
    paddingBlock: "3rem",
    paddingInline: "1.5rem",
    position: "relative",
    [SMALL]: {
      paddingBlock: "5rem",
      paddingInline: "3rem",
    },
  },
  // The hero's accent wash: a soft radial glow behind the headline, faint
  // enough to keep text contrast in both themes. Anchored at the top right
  // and fading to transparent well inside the box, so `overflow: hidden`
  // never clips a visible edge. Relative to `currentColor`, so it follows
  // the coatx theme instead of pinning a palette.
  glow: {
    backgroundImage:
      "radial-gradient(55% 65% at 80% 18%, color-mix(in srgb, currentColor 14%, transparent), transparent 70%)",
    inset: 0,
    pointerEvents: "none",
    position: "absolute",
  },
  heroBody: {
    display: "flex",
    flexDirection: "column",
    gap: "1.25rem",
    maxWidth: "42rem",
    position: "relative",
  },
  eyebrow: {
    color: colors.primary,
    fontSize: "0.875rem",
    fontWeight: 600,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
  },
  heroActions: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    paddingTop: "0.25rem",
    [SMALL]: {
      alignItems: "center",
      flexDirection: "row",
    },
  },
  grid: {
    display: "grid",
    gap: "1rem",
    gridTemplateColumns: "1fr",
    [SMALL]: {
      gridTemplateColumns: "repeat(3, 1fr)",
    },
  },
  icon: {
    color: colors.primary,
    height: "1.75rem",
    width: "1.75rem",
  },
  faqList: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  // The summary row inside each native `<details>`: question text plus the
  // coatx chevron. Everything else on the disclosure is a coatx recipe
  // (`collapsible()` on `<details>`, `collapsibleChevron()` on the icon,
  // `muted()` on the answer) — never hand-rolled StyleX for that.
  faqSummary: {
    alignItems: "center",
    cursor: "pointer",
    display: "flex",
    fontWeight: 500,
    gap: "0.5rem",
    justifyContent: "space-between",
    listStyle: "none",
    paddingBlock: "0.75rem",
    "::marker": {
      display: "none",
    },
    "::-webkit-details-marker": {
      display: "none",
    },
  },
  quote: {
    alignItems: "center",
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
    paddingBlock: "2rem",
    textAlign: "center",
  },
  stars: {
    color: colors.primary,
    display: "flex",
    gap: "0.25rem",
  },
  star: {
    height: "1.25rem",
    width: "1.25rem",
  },
  ctaRow: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    [SMALL]: {
      flexDirection: "row",
    },
  },
});

// `.astro` frontmatter is never StyleX-transformed, so components never
// resolve styles themselves: this record resolves once inside this compiled
// module and hands every section plain class strings.
export const landingClasses: { readonly [K in keyof typeof landingStyles]: string } = {
  stack: stylex.props(landingStyles.stack).className ?? "",
  hero: stylex.props(landingStyles.hero).className ?? "",
  glow: stylex.props(landingStyles.glow).className ?? "",
  heroBody: stylex.props(landingStyles.heroBody).className ?? "",
  eyebrow: stylex.props(landingStyles.eyebrow).className ?? "",
  heroActions: stylex.props(landingStyles.heroActions).className ?? "",
  grid: stylex.props(landingStyles.grid).className ?? "",
  icon: stylex.props(landingStyles.icon).className ?? "",
  faqList: stylex.props(landingStyles.faqList).className ?? "",
  faqSummary: stylex.props(landingStyles.faqSummary).className ?? "",
  quote: stylex.props(landingStyles.quote).className ?? "",
  stars: stylex.props(landingStyles.stars).className ?? "",
  star: stylex.props(landingStyles.star).className ?? "",
  ctaRow: stylex.props(landingStyles.ctaRow).className ?? "",
};
