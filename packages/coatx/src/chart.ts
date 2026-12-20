import * as stylex from "@stylexjs/stylex";

import { cx } from "./attrs.js";
import type { CoatxExtraOptions } from "./attrs.js";
import { colors, fonts, radii, shadows } from "./tokens.stylex.js";

export type ChartIndicator = "dot" | "line" | "dashed";

export type ChartSeries = 1 | 2 | 3 | 4 | 5;

export interface ChartIndicatorOptions extends CoatxExtraOptions {
  indicator?: ChartIndicator;
  series?: ChartSeries;
}

export interface ChartSwatchOptions extends CoatxExtraOptions {
  series?: ChartSeries;
}

export type ChartPartOptions = CoatxExtraOptions;

export const chartStyles = stylex.create({
  container: {
    aspectRatio: "16 / 9",
    boxSizing: "border-box",
    color: colors.foreground,
    display: "flex",
    flexDirection: "column",
    fontFamily: fonts.sans,
    fontSize: "0.75rem",
    fontVariantNumeric: "tabular-nums",
    justifyContent: "center",
    position: "relative",
    width: "100%",
  },
  indicator: {
    borderRadius: "2px",
    flexShrink: 0,
  },
  indicatorDashed: {
    backgroundColor: "transparent",
    borderStyle: "dashed",
    borderWidth: 1.5,
    height: "0.75rem",
    width: 0,
  },
  indicatorDot: {
    height: "0.625rem",
    width: "0.625rem",
  },
  indicatorLine: {
    height: "0.75rem",
    width: "0.25rem",
  },
  legend: {
    alignItems: "center",
    display: "flex",
    flexWrap: "wrap",
    gap: "1rem",
    justifyContent: "center",
    paddingTop: "0.75rem",
  },
  legendItem: {
    alignItems: "center",
    color: colors.mutedForeground,
    display: "inline-flex",
    fontFamily: fonts.sans,
    fontSize: "0.75rem",
    gap: "0.375rem",
    lineHeight: 1,
  },
  legendSwatch: {
    borderRadius: "2px",
    flexShrink: 0,
    height: "0.5rem",
    width: "0.5rem",
  },
  series1: {
    backgroundColor: colors.chart1,
    borderColor: colors.chart1,
  },
  series2: {
    backgroundColor: colors.chart2,
    borderColor: colors.chart2,
  },
  series3: {
    backgroundColor: colors.chart3,
    borderColor: colors.chart3,
  },
  series4: {
    backgroundColor: colors.chart4,
    borderColor: colors.chart4,
  },
  series5: {
    backgroundColor: colors.chart5,
    borderColor: colors.chart5,
  },
  tooltip: {
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: shadows.lg,
    boxSizing: "border-box",
    color: colors.foreground,
    display: "grid",
    fontFamily: fonts.sans,
    fontSize: "0.75rem",
    fontVariantNumeric: "tabular-nums",
    gap: "0.375rem",
    minWidth: "8rem",
    paddingBlock: "0.5rem",
    paddingInline: "0.625rem",
  },
  tooltipItem: {
    alignItems: "center",
    display: "flex",
    gap: "0.5rem",
    justifyContent: "space-between",
    lineHeight: 1.25,
  },
  tooltipLabel: {
    color: colors.foreground,
    fontWeight: 500,
    marginBlock: 0,
  },
});

const indicatorMap = {
  dashed: chartStyles.indicatorDashed,
  dot: chartStyles.indicatorDot,
  line: chartStyles.indicatorLine,
} as const;

const seriesMap = {
  1: chartStyles.series1,
  2: chartStyles.series2,
  3: chartStyles.series3,
  4: chartStyles.series4,
  5: chartStyles.series5,
} as const;

/** Responsive 16:9 chart container with tabular numerals and semantic chart tokens. */
export const chartContainer = (options: ChartPartOptions = {}): string =>
  cx([chartStyles.container], options);

/** Elevated tooltip surface for hovered chart data points. */
export const chartTooltip = (options: ChartPartOptions = {}): string =>
  cx([chartStyles.tooltip], options);

/** Header label inside `chartTooltip()`. */
export const chartTooltipLabel = (options: ChartPartOptions = {}): string =>
  cx([chartStyles.tooltipLabel], options);

/** Key/value series row inside `chartTooltip()`. */
export const chartTooltipItem = (options: ChartPartOptions = {}): string =>
  cx([chartStyles.tooltipItem], options);

/** Colored series indicator (`dot`, `line`, or `dashed`) for chart tooltips. */
export const chartTooltipIndicator = (
  options: ChartIndicatorOptions = {}
): string => {
  const { indicator = "dot", series = 1 } = options;

  return cx(
    [chartStyles.indicator, seriesMap[series], indicatorMap[indicator]],
    options
  );
};

/** Horizontal wrapping legend container beneath a chart. */
export const chartLegend = (options: ChartPartOptions = {}): string =>
  cx([chartStyles.legend], options);

/** Individual legend entry pairing a swatch and label. */
export const chartLegendItem = (options: ChartPartOptions = {}): string =>
  cx([chartStyles.legendItem], options);

/** Colored square swatch mapped to `colors.chart1`..`colors.chart5`. */
export const chartLegendSwatch = (options: ChartSwatchOptions = {}): string => {
  const { series = 1 } = options;

  return cx([chartStyles.legendSwatch, seriesMap[series]], options);
};
