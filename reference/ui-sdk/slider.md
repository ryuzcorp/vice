# slider

> One value, or a range of two, picked by dragging thumbs.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Slider } from "@ilha/ui-sdk/slider";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/slider` — `slider()`, `sliderTrack()`, `sliderRange()`, `sliderThumb()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Slider` (root) — One value, or a range of two, picked by dragging thumbs.
- `SliderControl` — The control the thumbs drag along.
- `SliderIndicator` — The filled part of the track, from the minimum to the value.
- `SliderThumb` — One thumb: drags one value, named for screen readers.
- `SliderTrack` — The track the thumbs drag along.
- `SliderValue` — The value as text, for screen readers and sighted users.

## Options (`Slider`)

- `value?`: `Value | undefined` — The value: a number for one thumb, or an array with one number per thumb, like `[20, 80]` for a range.
- `defaultValue?`: `Value | undefined` (default `min`) — The value at first, when uncontrolled.
- `onValueChange?`: `((value: Value, details: SliderValueChangeDetails) => void) | undefined` — Runs while the value changes: on every step of a drag or a key.
- `onValueCommit?`: `((value: Value, details: SliderValueCommitDetails) => void) | undefined` — Runs once an interaction that changed the value ends: the pointer lifts, the key comes up, or a screen reader adjusts it.
- `min?`: `number | undefined` (default `0`) — The lowest value.
- `max?`: `number | undefined` (default `100`) — The highest value.
- `step?`: `number | undefined` (default `1`) — How far one step moves, from `min`.
- `largeStep?`: `number | undefined` (default `10 steps`) — How far Page Up, Page Down and Shift with an arrow key move.
- `minStepsBetweenThumbs?`: `number | undefined` (default `0`) — How many steps apart neighbouring thumbs stay.
- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`) — The slider's axis.
- `thumbAlignment?`: `"center" | "edge" | undefined` (default `"center"`) — Where a thumb sits on its value.
- `disabled?`: `boolean | undefined` — Disables it like a native control: thumbs can't be focused or moved, and nothing is submitted.
- `readOnly?`: `boolean | undefined` — Keeps it focusable and submitted, but stops drags, keys and screen reader adjustments from changing it.
- `required?`: `boolean | undefined` — Marks it required, with `data-required`.
- `name?`: `string | undefined` — The name it submits under: the number, or a range as `"start/end"`.
- `form?`: `string | undefined` — The id of a form to belong to, when it isn't inside that form.
- `format?`: `NumberFormatOptions | (value: number) => string | undefined` — How values read, for screen readers and `SliderValue`: `Intl.NumberFormat` options, like `{ style: "currency", currency: "EUR" }`, or a function of the value.
- `locale?`: `string | undefined` — The locale values are formatted in.
- `controller?`: `SliderController` — Moves the slider from anywhere.

## State (`SliderState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `value`: `number | number[]` — The value: a number, or one number per thumb.
- `disabled`: `boolean` — Whether it's disabled, by itself or by a `<fieldset>`.
- `readOnly`: `boolean` — Whether it's read-only: it stays focusable and submitted, but drags and keys don't change it.
- `required`: `boolean` — Whether it's marked required.
- `dragging`: `boolean` — Whether a thumb is being dragged.
- `orientation`: `"horizontal" | "vertical"` — The slider's axis.

## Example

```tsx
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from "@ilha/ui-sdk/slider";
import { slider, sliderRange, sliderThumb, sliderTrack } from "coatx/slider";

export function DemoSlider() {
  return (
    <Slider defaultValue={50} min={0} max={100} aria-label="Volume" class={slider()}>
      <SliderControl>
        <SliderTrack class={sliderTrack()}>
          <SliderIndicator class={sliderRange()} />
        </SliderTrack>
        <SliderThumb aria-label="Volume" class={sliderThumb()} />
      </SliderControl>
    </Slider>
  );
}
```

