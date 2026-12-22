# meter

> The root, which is the meter.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Meter } from "@ilha/ui-sdk/meter";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/progress` — `progress()`, `progressTrack()`, `progressIndicator()`, `progressLabel()`, `progressValue()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Meter` (root) — The root, which is the meter.
- `MeterIndicator` — The filled part of the track, as wide as the value.
- `MeterLabel` — Names the meter.
- `MeterTrack` — The rail the indicator fills.
- `MeterValue` — The formatted value, like "40%".

## Options (`Meter`)

- `value`: `number` — The reading, between `min` and `max`.
- `min?`: `number | undefined` (default `0`) — The lowest value.
- `max?`: `number | undefined` (default `100`) — The highest value.
- `locale?`: `string | undefined` — The locale the value is formatted in.
- `format?`: `NumberFormatOptions | (value: number) => string | undefined` (default `{ style: "percent" }`) — How the value reads, for screen readers and the Value part: `Intl.NumberFormat` options, or a function of the value.
- `getValueLabel?`: `((value: number, details: GaugeLabelDetails<number>) => string) | undefined` — The text screen readers announce for the value, when the formatted value says too little, like "3 of 12 files".
- `id?`: `string | number | boolean | null | undefined`
- `title?`: `string | number | boolean | null | undefined`
- `lang?`: `string | number | boolean | null | undefined`
- `dir?`: `string | number | boolean | null | undefined`
- `hidden?`: `string | number | boolean | null | undefined`
- `tabindex?`: `string | number | null | undefined`
- `role?`: `string | number | boolean | null | undefined`
- `slot?`: `string | number | boolean | null | undefined`
- `part?`: `string | number | boolean | null | undefined`
- `accesskey?`: `string | number | boolean | null | undefined`
- `contenteditable?`: `string | number | boolean | null | undefined`
- `draggable?`: `string | number | boolean | null | undefined`
- `spellcheck?`: `string | number | boolean | null | undefined`
- `translate?`: `string | number | boolean | null | undefined`
- `inert?`: `string | number | boolean | null | undefined`
- `popover?`: `string | number | boolean | null | undefined`
- `autofocus?`: `string | number | boolean | null | undefined`

## State (`MeterState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `value`: `number` — The value, as given.
- `percent`: `number` — Where the value sits between `min` and `max`, from 0 to 100.

## Example

```tsx
import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@ilha/ui-sdk/meter";
import { progress, progressIndicator, progressLabel, progressTrack, progressValue } from "coatx/progress";

export function DemoMeter() {
  return (
    <Meter value={0.4} min={0} max={1} class={progress()}>
      <MeterLabel class={progressLabel()}>Storage</MeterLabel>
      <MeterTrack class={progressTrack()}>
        <MeterIndicator class={progressIndicator()} />
      </MeterTrack>
      <MeterValue class={progressValue()} />
    </Meter>
  );
}
```

