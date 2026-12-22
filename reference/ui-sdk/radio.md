# radio

> Radios that share one value, with one tab stop and arrow keys between them.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { RadioGroup, Radio } from "@ilha/ui-sdk/radio";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/radio` — `radioGroup()`, `radio()`, `radioIndicator()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `RadioGroup` (root) — Radios that share one value, with one tab stop and arrow keys between them.
- `Radio` (root) — A radio and the hidden native radio that takes part in the form.
- `RadioIndicator` — The dot inside the radio.

## Options (`RadioGroup`)

- `value?`: `T | null | undefined` — The checked radio's value.
- `defaultValue?`: `T | null | undefined` — The radio checked at first, when uncontrolled.
- `onValueChange?`: `((value: T | null, details: ChangeDetails<RadioGroupValueChangeReason>) => void) | undefined` — Runs when a user or a form reset wants to change the value.
- `disabled?`: `boolean | undefined` — Disables every radio like native ones: they can't be focused or changed, and the value isn't submitted.
- `readOnly?`: `boolean | undefined` — Keeps the items focusable and the value submitted, but stops changes.
- `required?`: `boolean | undefined` — Blocks form submission until an item is checked, with the browser's own message.
- `name?`: `string | undefined` — The name the value submits under.
- `form?`: `string | undefined` — The id of a form to belong to, when the group isn't inside that form.
- `loop?`: `boolean | undefined` (default `true`) — Whether arrow keys wrap from the last item to the first.
- `controller?`: `RadioGroupController` — Checks radios from anywhere.

## State (`RadioGroupState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `value`: `string | null` — The checked item's value.
- `disabled`: `boolean` — Whether the group is disabled, by itself or by a `<fieldset>`.
- `readOnly`: `boolean` — Whether the group is read-only: arrow keys still move focus, but nothing changes the checked item.
- `required`: `boolean` — Whether a form won't submit until an item is checked.

## Options (`Radio`)

- `value`: `string` — What the group's value becomes when this item is checked.

## State (`RadioState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `checked`: `boolean` — Whether this item is checked.
- `disabled`: `boolean` — Whether this item is disabled, by itself, its group or a `<fieldset>`.
- `readOnly`: `boolean` — Whether the group is read-only.
- `required`: `boolean` — Whether the group is required.

## Example

```tsx
import { Radio, RadioGroup, RadioIndicator } from "@ilha/ui-sdk/radio";
import { radio, radioGroup, radioIndicator } from "coatx/radio";

export function DemoRadio() {
  return (
    <RadioGroup defaultValue="hobby" aria-label="Plan" class={radioGroup()}>
      <Radio value="hobby" class={radio()}>
        <RadioIndicator class={radioIndicator()} />
        Hobby
      </Radio>
      <Radio value="pro" class={radio()}>
        <RadioIndicator class={radioIndicator()} />
        Pro
      </Radio>
    </RadioGroup>
  );
}
```

