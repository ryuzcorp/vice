# chart

> Chart container, tooltip, indicator, and legend recipes wired to semantic chart1–chart5 oklch tokens.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { chartContainer, chartTooltip, chartTooltipLabel, chartTooltipItem, chartTooltipIndicator, chartLegend, chartLegendItem, chartLegendSwatch } from "coatx/chart";`

## Recipes

- `chartStyles` — Compiled StyleX style map
- `chartContainer()` — Responsive 16:9 chart wrapper with tabular numerals
- `chartTooltip()` — Elevated tooltip surface for hovered data points
- `chartTooltipLabel()` — Tooltip heading row
- `chartTooltipItem()` — Series label & value row
- `chartTooltipIndicator()` — Series marker (`indicator`: `"dot"`, `"line"`, `"dashed"`; `series`: `1`–`5`)
- `chartLegend()` — Wrapping horizontal legend bar
- `chartLegendItem()` — Legend entry combining swatch and label
- `chartLegendSwatch()` — Series color swatch (`series`: `1`–`5`)

## Options (`chartTooltipIndicator`)

- `indicator?`: `"dot" | "line" | "dashed" | undefined` (default `"dot"`)
- `series?`: `1 | 2 | 3 | 4 | 5 | undefined` (default `1`)

## Options (`chartLegendSwatch`)

- `series?`: `1 | 2 | 3 | 4 | 5 | undefined` (default `1`)

## Example

```tsx
import {
  chartContainer,
  chartLegend,
  chartLegendItem,
  chartLegendSwatch,
  chartTooltip,
  chartTooltipIndicator,
  chartTooltipItem,
  chartTooltipLabel,
} from "coatx/chart";
import { colors } from "coatx/tokens.stylex";
```


Also exported: `chartStyles` — compiled StyleX maps for direct composition.
