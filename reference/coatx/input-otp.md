# input-otp

> Accessible one-time passcode slot recipes pairing with @ilha/ui-sdk/otp-input.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { inputOtp, inputOtpGroup, inputOtpSlot, inputOtpSeparator, inputOtpCaret } from "coatx/input-otp";`

## Recipes

- `inputOtpStyles` — Compiled StyleX style map
- `inputOtp()` — Root OTP input wrapper
- `inputOtpGroup()` — Connected group of character slots
- `inputOtpSlot()` — Individual slot box (`active`, `invalid`, `disabled`)
- `inputOtpSeparator()` — Visual divider between slot groups
- `inputOtpCaret()` — Reduced-motion-aware blinking caret bar

## Options (`inputOtpSlot`)

- `active?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `invalid?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import { OTPInput, OTPInputGroup, OTPInputSeparator, OTPInputSlot } from "@ilha/ui-sdk/otp-input";
import { inputOtp, inputOtpGroup, inputOtpSeparator, inputOtpSlot } from "coatx/input-otp";

export const VerifyCode = () => (
  <OTPInput maxLength={6} aria-label="Verification code" class={inputOtp()}>
    <OTPInputGroup class={inputOtpGroup()}>
      <OTPInputSlot index={0} class={inputOtpSlot()} />
      <OTPInputSlot index={1} class={inputOtpSlot()} />
      <OTPInputSlot index={2} class={inputOtpSlot()} />
    </OTPInputGroup>
    <OTPInputSeparator class={inputOtpSeparator()}>-</OTPInputSeparator>
    <OTPInputGroup class={inputOtpGroup()}>
      <OTPInputSlot index={3} class={inputOtpSlot()} />
      <OTPInputSlot index={4} class={inputOtpSlot()} />
      <OTPInputSlot index={5} class={inputOtpSlot()} />
    </OTPInputGroup>
  </OTPInput>
);
```


Also exported: `inputOtpStyles` — compiled StyleX maps for direct composition.
