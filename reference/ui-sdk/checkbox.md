# checkbox

> The control and the hidden native input that takes part in the form.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Checkbox, CheckboxGroup } from "@ilha/ui-sdk/checkbox";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/checkbox` — `checkbox()`, `checkboxIndicator()`, `checkboxGroup()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Checkbox` (root) — The control and the hidden native input that takes part in the form.
- `CheckboxGroup` (root) — Checkboxes that share a name and a list of checked values.
- `CheckboxIndicator` — The check inside the checkbox.

## Options (`Checkbox`)

- `form?`: `string | undefined` — The id of a form to belong to, when it isn't inside that form.
- `value?`: `string | undefined` (default `"on"`) — What it submits while checked.
- `disabled?`: `boolean | undefined` — Disables it like a native control: it can't be focused or changed, and isn't submitted.
- `name?`: `string | undefined` — The name it submits under.
- `checked?`: `CheckedState | undefined` — Whether it's checked.
- `defaultChecked?`: `CheckedState | undefined` (default `false`) — Whether it's checked at first, when uncontrolled.
- `required?`: `boolean | undefined` — Blocks form submission until it's checked, with the browser's own message.
- `readOnly?`: `boolean | undefined` — Keeps it focusable and submitted, but stops changes.
- `controller?`: `CheckboxController` — Toggles it from anywhere.
- `onCheckedChange?`: `((checked: CheckedState, details: ChangeDetails<CheckboxCheckedChangeReason>) => void) | undefined` — Runs when a user or a form reset wants to change it.
- `parent?`: `boolean | undefined` (default `false`) — Makes it the parent of its group: it checks or unchecks every checkbox in the group, and shows checked, unchecked or indeterminate from them.

## State (`CheckboxState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `checked`: `boolean` — Whether it's checked.
- `indeterminate`: `boolean` — Whether it's `"indeterminate"`, for a partly checked group.
- `disabled`: `boolean` — Whether it's disabled, by itself or by a `<fieldset>`.
- `readOnly`: `boolean` — Whether it's read-only: it stays focusable and submitted, but presses don't change it.
- `required`: `boolean` — Whether a form won't submit until it's checked.

## Options (`CheckboxGroup`)

- `value?`: `T[] | undefined` — The checked checkboxes' values.
- `defaultValue?`: `T[] | undefined` (default `[]`) — The values checked at first, when uncontrolled.
- `onValueChange?`: `((value: T[], details: ChangeDetails<CheckboxGroupValueChangeReason>) => void) | undefined` — Runs when a user or a form reset wants to change the value.
- `allValues?`: `T[] | undefined` — Every value a parent checkbox checks.
- `disabled?`: `boolean | undefined` — Disables every checkbox in the group, and leaves them out of the form.
- `readOnly?`: `boolean | undefined` — Makes every checkbox in the group read-only: focusable and submitted, but presses don't change it.
- `required?`: `boolean | undefined` — Blocks form submission until at least one checkbox is checked, with the browser's own message.
- `name?`: `string | undefined` — The name every checkbox in the group submits under.
- `form?`: `string | undefined` — The id of a form to belong to, when the group isn't inside that form.
- `controller?`: `CheckboxGroupController` — Checks values from anywhere.

## State (`CheckboxGroupState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `value`: `string[]` — The checked values.
- `disabled`: `boolean` — Whether the group is disabled, by itself or by a `<fieldset>`.
- `readOnly`: `boolean` — Whether the group is read-only: its checkboxes stay focusable and submitted, but presses don't change them.
- `required`: `boolean` — Whether a form won't submit until at least one of its checkboxes is checked.

## Example

```tsx
import { Checkbox, CheckboxIndicator } from "@ilha/ui-sdk/checkbox";
import { checkbox, checkboxIndicator } from "coatx/checkbox";

export function DemoCheckbox() {
  return (
    <Checkbox
      aria-label="Email notifications"
      defaultChecked
      class={checkbox()}
    >
      <CheckboxIndicator keepMounted class={checkboxIndicator()}>
        ✓
      </CheckboxIndicator>
    </Checkbox>
  );
}
```

