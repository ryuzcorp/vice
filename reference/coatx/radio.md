# radio

> Circular radio button, animated dot indicator, and group container.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { radioGroup, radio, radioIndicator } from "coatx/radio";`

## Recipes

- `radioStyles` — Compiled StyleX style map
- `radioGroup()` — Radio group container
- `radio()` — Radio item button recipe
- `radioIndicator()` — Checked dot indicator

## Options (`radioGroup`)

- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"vertical"`)

## Options (`radio`)

- `checked?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `invalid?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Options (`radioIndicator`)

- `checked?`: `boolean | undefined` (default `true`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import { Radio, RadioGroup, RadioIndicator } from "@ilha/ui-sdk/radio";
import { radio, radioGroup, radioIndicator } from "coatx/radio";

export const PlanRadios = () => (
  <RadioGroup aria-label="Plan" defaultValue="free" class={radioGroup()}>
    <Radio value="free" class={radio()}>
      <RadioIndicator keepMounted class={radioIndicator()} />
    </Radio>
  </RadioGroup>
);
```


Also exported: `radioStyles` — compiled StyleX maps for direct composition.
