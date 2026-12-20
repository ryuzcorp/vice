import * as stylex from "@stylexjs/stylex";

/**
 * Semantic color tokens matching shadcn/ui (Tailwind v4 Neutral / Vega oklch).
 * Override via `stylex.createTheme(colors, ...)` or `theme(mode, overrides)`.
 */
export const colors = stylex.defineVars({
  accent: "oklch(0.97 0 0)",
  accentForeground: "oklch(0.205 0 0)",
  background: "oklch(1 0 0)",
  border: "oklch(0.922 0 0)",
  card: "oklch(1 0 0)",
  cardForeground: "oklch(0.145 0 0)",
  chart1: "oklch(0.646 0.222 41.116)",
  chart2: "oklch(0.6 0.118 184.704)",
  chart3: "oklch(0.398 0.07 227.392)",
  chart4: "oklch(0.828 0.189 84.429)",
  chart5: "oklch(0.769 0.188 70.08)",
  destructive: "oklch(0.577 0.245 27.325)",
  destructiveForeground: "oklch(0.985 0 0)",
  foreground: "oklch(0.145 0 0)",
  info: "oklch(0.546 0.245 262.881)",
  infoForeground: "oklch(0.985 0 0)",
  input: "oklch(0.922 0 0)",
  inputBackground: "transparent",
  muted: "oklch(0.97 0 0)",
  mutedForeground: "oklch(0.556 0 0)",
  popover: "oklch(1 0 0)",
  popoverForeground: "oklch(0.145 0 0)",
  primary: "oklch(0.205 0 0)",
  primaryForeground: "oklch(0.985 0 0)",
  ring: "oklch(0.708 0 0)",
  secondary: "oklch(0.97 0 0)",
  secondaryForeground: "oklch(0.205 0 0)",
  success: "oklch(0.596 0.145 163.225)",
  successForeground: "oklch(0.985 0 0)",
  warning: "oklch(0.555 0.163 48.998)",
  warningForeground: "oklch(0.985 0 0)",
});

/** Border radius scale derived from shadcn/ui `--radius: 0.625rem`. */
export const radii = stylex.defineVars({
  full: "9999px",
  lg: "0.625rem",
  md: "0.5rem",
  sm: "0.375rem",
  xl: "0.875rem",
  xs: "0.25rem",
});

/** Typography stacks. */
export const fonts = stylex.defineVars({
  mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  sans: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
});

/** Subtle elevation shadows. */
export const shadows = stylex.defineVars({
  lg: "0 10px 15px -3px oklch(0 0 0 / 0.1), 0 4px 6px -4px oklch(0 0 0 / 0.1)",
  md: "0 4px 6px -1px oklch(0 0 0 / 0.1), 0 2px 4px -2px oklch(0 0 0 / 0.1)",
  sm: "0 1px 3px 0 oklch(0 0 0 / 0.1), 0 1px 2px -1px oklch(0 0 0 / 0.1)",
  xs: "0 1px 2px 0 oklch(0 0 0 / 0.05)",
});

/** Strong custom motion curves for responsive UI feedback, on-screen movement, and drawers. */
export const motion = stylex.defineVars({
  easeDrawer: "cubic-bezier(0.32, 0.72, 0, 1)",
  easeInOut: "cubic-bezier(0.77, 0, 0.175, 1)",
  easeOut: "cubic-bezier(0.23, 1, 0.32, 1)",
});
