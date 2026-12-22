# input

> A native <input>, wired to the Field it's in.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Input } from "@ilha/ui-sdk/input";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/input` — `input()`, `inputGroup()`, `inputAddon()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Input` (root) — A native <input>, wired to the Field it's in.
- `InputClear` — Empties the field in its group and focuses it.
- `InputGroup` — Holds an Input or Textarea with icons, text and buttons around it.

## Options (`Input`)

- `value?`: `string | undefined` — The value, for a controlled field.
- `defaultValue?`: `string | undefined` — The value it starts with.
- `onValueChange?`: `((value: string, details: ChangeDetails<InputValueChangeReason>) => void) | undefined` — Called when the user changes the value: typing (`"input-change"`), a Clear part (`"clear-press"`), a form reset (`"reset"`) or a controller (`"imperative"`).
- `controller?`: `InputController` — Reads and writes the field from anywhere.
- `onSelect?`: `((event: SelectionEvent<HTMLInputElement>) => void) | undefined`

## State (`InputState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `filled`: `boolean` — Whether the field holds any text.
- `disabled`: `boolean` — Whether the field is disabled.
- `readOnly`: `boolean` — Whether the field is read-only.
- `required`: `boolean` — Whether the field is required.

## Example

```tsx
import { Input, InputClear, InputGroup } from "@ilha/ui-sdk/input";
import { input, inputAddon, inputGroup } from "coatx/input";

export function DemoInput() {
  return (
    <InputGroup class={inputGroup()}>
      <span class={inputAddon()}>@</span>
      <Input name="handle" placeholder="username" aria-label="Username" class={input()} />
      <InputClear aria-label="Clear" />
    </InputGroup>
  );
}
```

