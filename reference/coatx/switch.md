# switch

> Sliding pill toggle switch track and animated thumb.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { switchRoot, switchThumb } from "coatx/switch";`

## Recipes

- `switchStyles` — Compiled StyleX style map
- `switchRoot()` — Switch track recipe
- `switchThumb()` — Sliding thumb recipe

## Options (`switchRoot`)

- `checked?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `size?`: `"default" | "sm" | undefined` (default `"default"`)

## Options (`switchThumb`)

- `checked?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `size?`: `"default" | "sm" | undefined` (default `"default"`)

## Example

```tsx
import { Switch, SwitchThumb } from "@ilha/ui-sdk/switch";
import { switchRoot, switchThumb } from "coatx/switch";

export const AlertsSwitch = () => (
  <Switch aria-label="Alerts" class={switchRoot()}>
    <SwitchThumb class={switchThumb()} />
  </Switch>
);
```


Also exported: `switchStyles` — compiled StyleX maps for direct composition.
