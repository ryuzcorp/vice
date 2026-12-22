# field

> Ties a form control to its label, description and error messages.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Field, FieldSet } from "@ilha/ui-sdk/field";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/field` — `field()`, `fieldLabel()`, `fieldDescription()`, `fieldError()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Field` (root) — Ties a form control to its label, description and error messages.
- `FieldSet` (root) — A native <fieldset>, so `disabled` disables every control inside it.
- `FieldControl` — A native control: an <input> by default, or anything through `render`.
- `FieldDescription` — Describes its Field.
- `FieldError` — Shows while the field shows as invalid.
- `FieldGroup` — Lays fields out.
- `FieldLabel` — The field's label, which names its control.
- `FieldLegend` — Names the field set.

## Options (`Field`)

- `name?`: `string | undefined` — The name the control submits under, when the control doesn't set its own.
- `disabled?`: `boolean | undefined` — Disables the control, and marks every part.
- `invalid?`: `boolean | undefined` — Whether the field shows as invalid, when your code decides, like a form library or an error from the server.

## State (`FieldState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `disabled`: `boolean` — Whether the field is disabled, by itself or by a `<fieldset>`.
- `required`: `boolean` — Whether the control is required, read from its `required` or `aria-required`.
- `focused`: `boolean` — Whether focus is inside the control.
- `invalid`: `boolean` — Whether the field shows as invalid: `invalid` when you pass it, else the browser's validation once shown.
- `valid`: `boolean` — Whether the browser's validation passes, once shown.

## Options (`FieldSet`)

- `disabled?`: `boolean | undefined` — Disables every control inside it, except those in its legend, and leaves them out of the form.

## State (`FieldSetState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `disabled`: `boolean` — Whether the field set is disabled, by itself or by a field set around it.

## Example

```tsx
import { Field, FieldControl, FieldDescription, FieldError, FieldLabel } from "@ilha/ui-sdk/field";
import { field, fieldDescription, fieldError, fieldLabel } from "coatx/field";
import { input } from "coatx/input";

export function DemoField() {
  return (
    <Field class={field()}>
      <FieldLabel class={fieldLabel()}>Email</FieldLabel>
      <FieldControl name="email" type="email" placeholder="ada@example.com" class={input()} />
      <FieldDescription class={fieldDescription()}>We never share it.</FieldDescription>
      <FieldError class={fieldError()} />
    </Field>
  );
}
```

