# switch

> A control that turns a setting on or off, with the hidden native input that takes part in the form.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Switch } from "@ilha/ui-sdk/switch";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/switch` — `switchRoot()`, `switchThumb()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Switch` (root) — A control that turns a setting on or off, with the hidden native input that takes part in the form.
- `SwitchThumb` — The thumb that slides along the switch as it turns on or off.

## Options (`Switch`)

- `checked?`: `boolean | undefined` — Whether it's checked.
- `defaultChecked?`: `boolean | undefined` (default `false`) — Whether it's checked at first, when uncontrolled.
- `onCheckedChange?`: `((checked: boolean, details: ChangeDetails<CheckboxCheckedChangeReason>) => void) | undefined` — Runs when a user or a form reset wants to change it.
- `disabled?`: `boolean | undefined` — Disables it like a native control: it can't be focused or changed, and isn't submitted.
- `readOnly?`: `boolean | undefined` — Keeps it focusable and submitted, but stops changes.
- `required?`: `boolean | undefined` — Blocks form submission until it's checked, with the browser's own message.
- `name?`: `string | undefined` — The name it submits under.
- `value?`: `string | undefined` (default `"on"`) — What it submits while checked.
- `form?`: `string | undefined` — The id of a form to belong to, when it isn't inside that form.
- `controller?`: `SwitchController` — Toggles it from anywhere.

## State (`SwitchState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `disabled`: `boolean` — Whether it's disabled, by itself or by a `<fieldset>`.
- `checked`: `boolean` — Whether it's checked.
- `required`: `boolean` — Whether a form won't submit until it's checked.
- `readOnly`: `boolean` — Whether it's read-only: it stays focusable and submitted, but presses don't change it.

## Example

```tsx
import { Switch, SwitchThumb } from "@ilha/ui-sdk/switch";
import { switchRoot, switchThumb } from "coatx/switch";

export function DemoSwitch() {
  return (
    <Switch aria-label="Alerts" class={switchRoot()}>
      <SwitchThumb class={switchThumb()} />
    </Switch>
  );
}
```

