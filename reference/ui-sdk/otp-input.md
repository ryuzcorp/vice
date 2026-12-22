# otp-input

> The root: the slots, and the one real input over them.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { OTPInput } from "@ilha/ui-sdk/otp-input";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/input-otp` — `inputOtp()`, `inputOtpGroup()`, `inputOtpSlot()`, `inputOtpSeparator()`, `inputOtpCaret()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `OTPInput` (root) — The root: the slots, and the one real input over them.
- `OTPInputGroup` — Lays out a run of slots.
- `OTPInputSeparator` — Drawn between groups, like a dash.
- `OTPInputSlot` — One character of the code.

## Options (`OTPInput`)

- `form?`: `string | undefined` — The id of a form to belong to, when it isn't inside that form.
- `value?`: `string | undefined` — The code, for a controlled input.
- `disabled?`: `boolean | undefined` — Disables it like a native input: it can't be focused, and isn't submitted.
- `name?`: `string | undefined` — The name it submits the code under.
- `defaultValue?`: `string | undefined` (default `""`) — The code it starts with, when uncontrolled.
- `required?`: `boolean | undefined` — Requires a code before the form submits.
- `readOnly?`: `boolean | undefined` — Makes it read-only: focusable and submitted, but the code can't change.
- `pattern?`: `RegExp | "digits" | "letters" | "alphanumeric" | undefined` (default `"digits"`) — Which characters it accepts: `"digits"`, `"letters"`, `"alphanumeric"`, or a regular expression each character must match, like `/[A-F0-9]/i`.
- `onValueChange?`: `((value: string, details: ChangeDetails<OTPInputValueChangeReason>) => void) | undefined` — Runs when the code changes: typing or deleting (`"input-change"`), a paste (`"paste"`), the browser's undo and redo, a form reset, or a controller.
- `onValueCommit?`: `((value: string, details: CommitDetails<OTPInputValueChangeReason>) => void) | undefined` — Runs when a change fills every slot, with the whole code, like to verify it.
- `maxLength?`: `number | undefined` (default `6`) — How many characters the code has, one slot each.
- `inputMode?`: `"text" | "none" | "numeric" | "decimal" | "tel" | undefined` (default `"numeric" for digits, "text" otherwise`) — The keyboard touch screens show.
- `textAlign?`: `"start" | "end" | "center" | undefined` (default `"start"`) — Where the invisible input keeps its text and caret.
- `autoComplete?`: `string | undefined` (default `"one-time-code"`) — The input's `autocomplete`.
- `controller?`: `OTPInputController` — Reads and writes the code from anywhere.

## State (`OTPInputState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `value`: `string` — The code.
- `slots`: `OTPInputSlotData[]` — One entry per slot: its character, whether it's active, and whether it draws a caret.
- `focused`: `boolean` — Whether the input has focus.
- `complete`: `boolean` — Whether every slot is filled.
- `disabled`: `boolean` — Whether it's disabled, by itself or by a `<fieldset>`.

## Example

```tsx
import { OTPInput, OTPInputGroup, OTPInputSlot } from "@ilha/ui-sdk/otp-input";
import { inputOtp, inputOtpGroup, inputOtpSlot } from "coatx/input-otp";

export function DemoOtpInput() {
  return (
    <OTPInput maxLength={6} aria-label="One-time code" class={inputOtp()}>
      <OTPInputGroup class={inputOtpGroup()}>
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <OTPInputSlot key={index} index={index} class={inputOtpSlot()} />
        ))}
      </OTPInputGroup>
    </OTPInput>
  );
}
```

