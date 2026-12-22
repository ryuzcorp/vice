# number-input

> The root, and the hidden input that submits the number as is.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { NumberInput } from "@ilha/ui-sdk/number-input";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/input` — `input()`, `inputGroup()`, `inputAddon()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `NumberInput` (root) — The root, and the hidden input that submits the number as is.
- `NumberInputControl` — The text field, which shows the formatted number and takes typing.
- `NumberInputDecrement` — Steps down once, then repeats while held.
- `NumberInputGroup` — Holds the input and its buttons.
- `NumberInputIncrement` — Steps up once, then repeats while held.
- `NumberInputScrubArea` — Drag across it to change the value.
- `NumberInputScrubAreaCursor` — Stands in for the mouse cursor while a scrub locks the pointer.

## Options (`NumberInput`)

- `value?`: `number | null | undefined` — The value, or null for an empty field.
- `defaultValue?`: `number | null | undefined` (default `null`) — The value at first, when uncontrolled.
- `onValueChange?`: `((value: number | null, details: ChangeDetails<NumberInputValueChangeReason>) => void) | undefined` — Runs when the value changes: as a typed number becomes valid, and on every step.
- `onValueCommit?`: `((value: number | null, details: CommitDetails<NumberInputValueChangeReason>) => void) | undefined` — Runs once an interaction that changed the value ends: typing is committed, a key or a button is released, or a scrub ends.
- `min?`: `number | undefined` — The lowest value.
- `max?`: `number | undefined` — The highest value.
- `step?`: `number | undefined` (default `1, or the smallest percent a percent format shows, like 0.01`) — How far one step moves.
- `largeStep?`: `number | undefined` (default `10 steps`) — How far Page Up, Page Down, and Shift with an arrow key, a button, the wheel or a scrub move.
- `smallStep?`: `number | undefined` (default `a tenth of a step`) — How far Alt (Option on a Mac) with an arrow key, the wheel or a scrub moves, for fine changes.
- `format?`: `NumberFormatOptions | undefined` — How the value shows: `Intl.NumberFormat` options, like `{ style: "currency", currency: "USD" }`.
- `locale?`: `string | undefined` — The locale for formatting and reading typed numbers.
- `wheel?`: `boolean | undefined` (default `false`) — Lets the mouse wheel step the value while the input has focus.
- `disabled?`: `boolean | undefined` — Disables it like a native control: it can't be focused or changed, and isn't submitted.
- `readOnly?`: `boolean | undefined` — Keeps it focusable and submitted, but stops changes.
- `required?`: `boolean | undefined` — Blocks form submission while it's empty, with the browser's own message.
- `name?`: `string | undefined` — The name it submits under.
- `form?`: `string | undefined` — The id of a form to belong to, when it isn't inside that form.
- `controller?`: `NumberInputController` — Steps it from anywhere.

## State (`NumberInputState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `value`: `number | null` — The value, or null when empty.
- `disabled`: `boolean` — Whether it's disabled, by itself or by a `<fieldset>`.
- `readOnly`: `boolean` — Whether it's read-only: it stays focusable and submitted, but typing, steps and scrubs don't change it.
- `required`: `boolean` — Whether a form won't submit while it's empty.
- `scrubbing`: `boolean` — Whether a scrub is moving the value.

## Example

```tsx
import { NumberInput, NumberInputControl, NumberInputDecrement, NumberInputGroup, NumberInputIncrement } from "@ilha/ui-sdk/number-input";
import { button } from "coatx/button";
import { input } from "coatx/input";

export function DemoNumberInput() {
  return (
    <NumberInput defaultValue={1} min={0} max={10} aria-label="Guests">
      <NumberInputGroup>
        <NumberInputDecrement aria-label="Fewer" class={button({ variant: "outline", size: "iconSm" })}>−</NumberInputDecrement>
        <NumberInputControl class={input({ size: "sm" })} />
        <NumberInputIncrement aria-label="More" class={button({ variant: "outline", size: "iconSm" })}>+</NumberInputIncrement>
      </NumberInputGroup>
    </NumberInput>
  );
}
```

