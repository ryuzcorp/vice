/**
 * Layout for the game shell, in StyleX (like the app template): spacing,
 * placement, typography and breakpoints only. Component surfaces and
 * controls come from coatx recipes applied in `src/ui.tsx`; the page defaults
 * and canvas frame live in `src/style.css`.
 */
import * as stylex from "@stylexjs/stylex";
import { theme } from "coatx/themes.stylex";

// Breakpoints (kept as literal keys because StyleX only compiles static
// media queries):
//   coarse + small: touch pad visible, keyboard hint hidden;
//   short: compact gaps, smaller pad, stage capped to fit the viewport;
//   landscape touch: HUD on top, stage and pad side by side.

const styles = stylex.create({
  app: {
    width: "100%",
    maxWidth: "540px",
    marginInlineStart: "auto",
    marginInlineEnd: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "clamp(10px, 2vh, 16px)",
    "@media (max-height: 640px)": {
      gap: "8px",
    },
    "@media (orientation: landscape) and (max-height: 600px) and (pointer: coarse)": {
      width: "100%",
      maxWidth: "760px",
      display: "grid",
      gridTemplateColumns: "minmax(0, 1fr) auto",
      gridTemplateAreas: '"hud hud" "stage touch"',
      columnGap: "18px",
      rowGap: "8px",
      alignItems: "center",
    },
  },
  hud: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "0.75rem",
    "@media (orientation: landscape) and (max-height: 600px) and (pointer: coarse)": {
      gridArea: "hud",
    },
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "0.625rem",
    minWidth: 0,
  },
  mark: {
    width: "12px",
    height: "12px",
    flexShrink: 0,
    borderRadius: "4px",
    backgroundImage:
      "linear-gradient(135deg, var(--game-accent) 0%, var(--game-accent-strong) 100%)",
    boxShadow: "0 0 16px rgba(110, 231, 200, 0.55)",
  },
  brandTitle: {
    margin: 0,
    color: "var(--game-text)",
    fontSize: "clamp(1rem, 2.4vw, 1.15rem)",
    fontWeight: 650,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
  },
  stats: {
    display: "flex",
    alignItems: "center",
    gap: "0.625rem",
  },
  // Pair with `card()` from coatx/card: this layer only compacts the card
  // into the baseline-aligned score chip and overrides its padding/gap.
  scoreCard: {
    display: "flex",
    flexDirection: "row",
    alignItems: "baseline",
    gap: "0.5rem",
    paddingBlock: "0.45rem",
    paddingInline: "0.75rem",
  },
  scoreLabel: {
    color: "var(--game-muted)",
    fontSize: "10px",
    fontWeight: 600,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
  },
  scoreValue: {
    minWidth: "1.4ch",
    color: "var(--game-accent)",
    fontSize: "20px",
    fontWeight: 700,
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
    textAlign: "right",
  },
  reset: {
    // coatx's default button is 2.25rem; give touch targets 44px.
    "@media (hover: none), (pointer: coarse), (max-width: 640px)": {
      minHeight: "2.75rem",
    },
  },
  resetKbd: {
    "@media (hover: none), (pointer: coarse), (max-width: 640px)": {
      display: "none",
    },
  },
  stageWrap: {
    display: "flex",
    justifyContent: "center",
    minWidth: 0,
    "@media (orientation: landscape) and (max-height: 600px) and (pointer: coarse)": {
      gridArea: "stage",
      justifyContent: "flex-end",
    },
  },
  stage: {
    width: "100%",
    aspectRatio: "1 / 1",
    "@media (max-height: 640px)": {
      width: "min(100%, calc(100dvh - 180px))",
    },
    "@media (orientation: landscape) and (max-height: 600px) and (pointer: coarse)": {
      width: "min(100%, calc(100dvh - 84px))",
    },
  },
  touch: {
    display: "none",
    justifyContent: "center",
    "@media (hover: none), (pointer: coarse), (max-width: 640px)": {
      display: "flex",
    },
    "@media (orientation: landscape) and (max-height: 600px) and (pointer: coarse)": {
      display: "flex",
      gridArea: "touch",
    },
  },
  dpad: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 54px)",
    gridTemplateRows: "repeat(3, 54px)",
    gap: "8px",
    "@media (max-height: 640px)": {
      gridTemplateColumns: "repeat(3, 46px)",
      gridTemplateRows: "repeat(3, 46px)",
      gap: "6px",
    },
  },
  pad: {
    width: "100%",
    height: "100%",
    minWidth: 0,
    paddingBlock: 0,
    paddingInline: 0,
    fontSize: "1rem",
    touchAction: "none",
    "@media (max-height: 640px)": {
      fontSize: "0.875rem",
    },
  },
  padUp: {
    gridArea: "1 / 2",
  },
  padLeft: {
    gridArea: "2 / 1",
  },
  padRight: {
    gridArea: "2 / 3",
  },
  padDown: {
    gridArea: "3 / 2",
  },
  padHub: {
    gridArea: "2 / 2",
    alignSelf: "center",
    justifySelf: "center",
    width: "14px",
    height: "14px",
    borderRadius: "50%",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--game-line-strong)",
    backgroundColor: "rgba(255, 255, 255, 0.03)",
  },
  hint: {
    margin: 0,
    textAlign: "center",
    color: "var(--game-muted)",
    fontSize: "12px",
    letterSpacing: "0.01em",
    "@media (max-height: 640px)": {
      display: "none",
    },
  },
  hintKeyboard: {
    display: "inline",
    "@media (hover: none), (pointer: coarse), (max-width: 640px)": {
      display: "none",
    },
  },
  hintTouch: {
    display: "none",
    "@media (hover: none), (pointer: coarse), (max-width: 640px)": {
      display: "inline",
    },
  },
});

// Compiled class strings, ready for Ilha `class={layout.app}` or a coatx
// recipe's `class` option (`button({ variant: "outline", class: layout.reset })`).
// `app` also carries the coatx dark theme classes, so every coatx recipe
// rendered inside #app follows the dark board tokens.
export const layout = {
  app: `${stylex.attrs(styles.app).class ?? ""} ${theme("dark")}`,
  hud: stylex.attrs(styles.hud).class ?? "",
  brand: stylex.attrs(styles.brand).class ?? "",
  mark: stylex.attrs(styles.mark).class ?? "",
  brandTitle: stylex.attrs(styles.brandTitle).class ?? "",
  stats: stylex.attrs(styles.stats).class ?? "",
  scoreCard: stylex.attrs(styles.scoreCard).class ?? "",
  scoreLabel: stylex.attrs(styles.scoreLabel).class ?? "",
  scoreValue: stylex.attrs(styles.scoreValue).class ?? "",
  reset: stylex.attrs(styles.reset).class ?? "",
  resetKbd: stylex.attrs(styles.resetKbd).class ?? "",
  stageWrap: stylex.attrs(styles.stageWrap).class ?? "",
  stage: stylex.attrs(styles.stage).class ?? "",
  touch: stylex.attrs(styles.touch).class ?? "",
  dpad: stylex.attrs(styles.dpad).class ?? "",
  pad: stylex.attrs(styles.pad).class ?? "",
  padUp: stylex.attrs(styles.padUp).class ?? "",
  padLeft: stylex.attrs(styles.padLeft).class ?? "",
  padRight: stylex.attrs(styles.padRight).class ?? "",
  padDown: stylex.attrs(styles.padDown).class ?? "",
  padHub: stylex.attrs(styles.padHub).class ?? "",
  hint: stylex.attrs(styles.hint).class ?? "",
  hintKeyboard: stylex.attrs(styles.hintKeyboard).class ?? "",
  hintTouch: stylex.attrs(styles.hintTouch).class ?? "",
} as const;
