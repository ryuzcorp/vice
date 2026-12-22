# segmented-control

> Compact mutually-exclusive segmented bar with elevated active item.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { segmentedControl, segmentedControlItem, segmentedControlIndicator } from "coatx/segmented-control";`

## Recipes

- `segmentedControlStyles` — Compiled StyleX style map
- `segmentedControl()` — Root segmented track
- `segmentedControlItem()` — Individual option item
- `segmentedControlIndicator()` — Sliding active pill indicator

## Options (`segmentedControl`)

- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`)
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `fullWidth?`: `boolean | undefined` (default `false`)

## Options (`segmentedControlItem`)

- `checked?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `size?`: `"default" | "sm" | undefined` (default `"default"`)

## Example

```tsx
import { SegmentedControl, SegmentedControlItem } from "@ilha/ui-sdk/segmented-control";
import { segmentedControl, segmentedControlItem } from "coatx/segmented-control";

export const ViewMode = () => (
  <SegmentedControl aria-label="View" defaultValue="grid" class={segmentedControl()}>
    <SegmentedControlItem value="list" class={segmentedControlItem()}>
      List
    </SegmentedControlItem>
    <SegmentedControlItem value="grid" class={segmentedControlItem()}>
      Grid
    </SegmentedControlItem>
  </SegmentedControl>
);
```


Also exported: `segmentedControlStyles` — compiled StyleX maps for direct composition.
