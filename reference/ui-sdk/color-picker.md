# color-picker

> The root: a group around the picker's parts, and the hidden input the form submits.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { ColorPicker } from "@ilha/ui-sdk/color-picker";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/popover` — `popoverContent()`, `popoverArrow()`, `popoverTitle()`, `popoverDescription()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `ColorPicker` (root) — The root: a group around the picker's parts, and the hidden input the form submits.
- `ColorPickerArea` — A surface for two channels, `x` and `y`.
- `ColorPickerAreaCanvas` — Paints the area pixel by pixel, for channels no gradient draws, like OKLCH's chroma by lightness.
- `ColorPickerAreaThumb` — The area's thumb: a slider screen readers hear as both channels.
- `ColorPickerChannelInput` — A number input for one `channel`, in the units people read it in.
- `ColorPickerEyeDropper` — A button that picks a color from the screen, where the browser can.
- `ColorPickerInput` — A text input that reads any CSS color on Enter or blur.
- `ColorPickerSlider` — A track for one `channel`, drawn by `--color-slider-background`.
- `ColorPickerSliderThumb` — The slider's thumb, at `--color-slider-thumb-position`.
- `ColorPickerSwatch` — The color itself, as `--color-picker-color`, named for screen readers.
- `ColorPickerSwatchItem` — A preset color, as `--color-picker-color`.
- `ColorPickerSwatches` — A list of preset colors.

## Options (`ColorPicker`)

_No options besides `class`/`children`._


## State (`ColorPickerState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `value`: `string` — The value, as a CSS color.
- `color`: `Color` — The color the parts show, in the picker's space.
- `space`: `ColorPickerSpace` — The space the parts edit in.
- `disabled`: `boolean` — Whether it's disabled, by itself or by a `<fieldset>`.
- `readOnly`: `boolean` — Whether it's read-only: the parts stay focusable, but nothing changes the value.
- `required`: `boolean` — Whether it's marked required.
- `outOfGamut`: `boolean` — Whether the color the parts show is outside the gamut, so the value is the closest one inside.

## Example

```tsx
import { ColorPicker, ColorPickerArea, ColorPickerAreaThumb, ColorPickerSlider, ColorPickerSliderThumb, ColorPickerSwatches, ColorPickerSwatchItem } from "@ilha/ui-sdk/color-picker";
import { button } from "coatx/button";
import { popoverContent } from "coatx/popover";

export function DemoColorPicker() {
  return (
    <ColorPicker defaultValue="#3b82f6" class={popoverContent()}>
      <ColorPickerArea aria-label="Saturation and lightness">
        <ColorPickerAreaThumb />
      </ColorPickerArea>
      <ColorPickerSlider channel="hue" aria-label="Hue">
        <ColorPickerSliderThumb />
      </ColorPickerSlider>
      <ColorPickerSwatches>
        <ColorPickerSwatchItem value="#3b82f6" class={button({ variant: "outline", size: "icon" })} />
        <ColorPickerSwatchItem value="#ef4444" class={button({ variant: "outline", size: "icon" })} />
      </ColorPickerSwatches>
    </ColorPicker>
  );
}
```

