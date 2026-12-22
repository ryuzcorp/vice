import * as stylex from "@stylexjs/stylex";
import { theme, themeVars } from "coatx/themes.stylex";

const styles = stylex.create({
  root: {
    display: "flex",
    color: "var(--game-text)",
    backgroundImage:
      "linear-gradient(135deg, var(--game-accent) 0%, transparent 100%)",
    fill: "url(#gradient)",
    fontFamily: "Red Hat Text, sans-serif",
    gridArea: "hud",
  },
});

export const ValidColors = () => (
  <div class={theme("dark")} style={themeVars({ colors: { primary: "oklch(0.62 0.21 255)" } })}>
    <span style={{ color: "transparent", borderColor: "currentColor" }}>
      allowed keywords
    </span>
    <span className="hero" style={styles.root}>
      stylex reference
    </span>
  </div>
);
