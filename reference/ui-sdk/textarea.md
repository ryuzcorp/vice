# textarea

> A multi-line text field that grows with its content when `autoResize`.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Textarea } from "@ilha/ui-sdk/textarea";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/textarea` — `textarea()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Textarea` (root) — A multi-line text field that grows with its content when `autoResize`.

## Options (`Textarea`)

- `value?`: `string | undefined` — The value, for a controlled field.
- `defaultValue?`: `string | undefined` — The value it starts with.
- `onValueChange?`: `((value: string, details: ChangeDetails<InputValueChangeReason>) => void) | undefined` — Called when the user changes the value: typing (`"input-change"`), a Clear part (`"clear-press"`), a form reset (`"reset"`) or a controller (`"imperative"`).
- `controller?`: `{ getValue: () => string; setValue: (value: string, options?: ChangeOptions<InputValueChangeReason> | undefined) => bo …` — Reads and writes the field from anywhere.
- `autoResize?`: `boolean | undefined` (default `false`) — Grows and shrinks with the text.
- `onSubmit?`: `((value: string, details: TextareaSubmitDetails) => void) | undefined` — Runs on the submit shortcut, unless an input method is composing.
- `submitShortcut?`: `"enter" | "mod+enter" | undefined` — Which keys submit: `"enter"`, with Shift+Enter for a new line, or `"mod+enter"`, with Enter for a new line.
- `onSelect?`: `((event: SelectionEvent<HTMLTextAreaElement>) => void) | undefined`

## Example

```tsx
import { Textarea } from "@ilha/ui-sdk/textarea";
import { textarea } from "coatx/textarea";

export function DemoTextarea() {
  return <Textarea name="bio" rows={3} placeholder="Tell us about yourself" aria-label="Bio" class={textarea()} />;
}
```

