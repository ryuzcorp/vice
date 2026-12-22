# password-input

> Holds the field and its toggle.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { PasswordInput } from "@ilha/ui-sdk/password-input";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/input` — `input()`, `inputGroup()`, `inputAddon()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `PasswordInput` (root) — Holds the field and its toggle.
- `PasswordInputControl` — The native <input>.
- `PasswordInputToggle` — Shows and hides the password.

## Options (`PasswordInput`)

- `value?`: `string | undefined` — The value, for a controlled field.
- `defaultValue?`: `string | undefined` — The value it starts with.
- `onValueChange?`: `((value: string, details: ChangeDetails<InputValueChangeReason>) => void) | undefined` — Called when the user changes the value: typing (`"input-change"`), a Clear part (`"clear-press"`), a form reset (`"reset"`) or a controller (`"imperative"`).
- `visible?`: `boolean | undefined` — Whether the password is shown.
- `defaultVisible?`: `boolean | undefined` (default `false`) — Whether the password is shown at first, when uncontrolled.
- `onVisibleChange?`: `((visible: boolean, details: ChangeDetails<PasswordInputVisibleChangeReason>) => void) | undefined` — Runs when the password wants to be shown or hidden: the toggle (`"toggle-press"`), submitting or resetting its form (`"form-submit"`, `"reset"`), the page being hidden (`"page-hide"`) or a controller (`"imperative"`).
- `autoComplete?`: `(string & {}) | "current-password" | "new-password" | "off" | undefined` (default `"current-password"`) — What the browser and password managers fill in: `"current-password"` for signing in, `"new-password"` for signing up or changing it.
- `name?`: `string | undefined` — The name the password submits under.
- `form?`: `string | undefined` — The id of the form the field belongs to, when it isn't inside it.
- `required?`: `boolean | undefined` — Whether a password is required to submit the form.
- `disabled?`: `boolean | undefined` — Disables the field and the toggle.
- `readOnly?`: `boolean | undefined` — Makes the field read-only.
- `controller?`: `PasswordInputController` — Reads, writes, shows and hides it from anywhere.

## State (`PasswordInputState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `visible`: `boolean` — Whether the password is shown.
- `capsLock`: `boolean` — Whether Caps Lock is on while the field has focus.
- `filled`: `boolean` — Whether the field holds any text.
- `disabled`: `boolean` — Whether the field is disabled, by itself, its Field or a `<fieldset>`.
- `readOnly`: `boolean` — Whether the field is read-only.
- `required`: `boolean` — Whether a form won't submit while the field is empty.

## Example

```tsx
import { PasswordInput, PasswordInputControl, PasswordInputToggle } from "@ilha/ui-sdk/password-input";
import { button } from "coatx/button";
import { input } from "coatx/input";

export function DemoPasswordInput() {
  return (
    <PasswordInput name="password">
      <PasswordInputControl aria-label="Password" placeholder="••••••••" class={input()} />
      <PasswordInputToggle aria-label="Show password" class={button({ variant: "ghost", size: "sm" })}>Show</PasswordInputToggle>
    </PasswordInput>
  );
}
```

