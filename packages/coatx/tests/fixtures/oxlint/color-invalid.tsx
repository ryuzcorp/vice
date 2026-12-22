import * as stylex from "@stylexjs/stylex";

const styles = stylex.create({
  root: { display: "flex", color: "#ffffff" },
  glow: {
    boxShadow: "0 0 16px rgba(110, 231, 200, 0.55)",
    backgroundColor: "oklch(0.6 0.2 250)",
  },
  flat: {
    background: "rgb(0,0,0)",
    outlineColor: "red",
  },
  nested: {
    "@media (min-width: 640px)": { borderColor: "hsl(220 80% 50%)" },
  },
});

export const InvalidColors = () => (
  <div>
    <span style={{ color: "red" }}>named colour</span>
    <span style={{ border: "1px solid blue" }}>shorthand</span>
    <span style="color: #fff; width: 100%">style string</span>
    <span className="hero" style={styles.root}>
      stylex reference
    </span>
  </div>
);
