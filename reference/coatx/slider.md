# slider

> Horizontal and vertical range slider track, filled range, and draggable thumb.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { slider, sliderTrack, sliderRange, sliderThumb } from "coatx/slider";`

## Recipes

- `sliderStyles` — Compiled StyleX style map
- `slider()` — Slider root container
- `sliderTrack()` — Rail track recipe
- `sliderRange()` — Filled progress bar
- `sliderThumb()` — Draggable thumb handle

## Options (`slider`)

- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`)
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Options (`sliderTrack`)

- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`)

## Options (`sliderRange`)

- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`)

## Options (`sliderThumb`)

- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@ilha/ui-sdk/slider";
import { slider, sliderRange, sliderThumb, sliderTrack } from "coatx/slider";

export const VolumeSlider = () => (
  <Slider defaultValue={50} class={slider()}>
    <SliderControl style="width:100%">
      <SliderTrack class={sliderTrack()}>
        <SliderIndicator class={sliderRange()} />
        <SliderThumb aria-label="Volume" class={sliderThumb()} />
      </SliderTrack>
    </SliderControl>
  </Slider>
);
```


Also exported: `sliderStyles` — compiled StyleX maps for direct composition.
