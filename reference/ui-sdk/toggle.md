# toggle

> A button that stays pressed.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Toggle, ToggleGroup } from "@ilha/ui-sdk/toggle";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/toggle` — `toggle()`, `toggleGroup()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Toggle` (root) — A button that stays pressed.
- `ToggleGroup` (root) — Toggles that share one value, with one tab stop and arrow keys between them.
- `ToggleIcon` — An icon inside a toggle.

## Options (`Toggle`)

- `pressed?`: `false | true | "mixed" | undefined` — Whether it's pressed.
- `defaultPressed?`: `false | true | "mixed" | undefined` (default `false`) — Whether it's pressed at first, when uncontrolled.
- `onPressedChange?`: `((pressed: boolean, details: ChangeDetails<TogglePressedChangeReason>) => void) | undefined` — Runs when a press wants to change it.
- `value?`: `string | undefined` — Identifies the toggle inside a group, whose value lists the pressed toggles' values.
- `disabled?`: `boolean | undefined` (default `false`) — Stops presses.
- `focusableWhenDisabled?`: `boolean | undefined` (default `false`) — Keeps a disabled toggle in the tab order with `aria-disabled` instead of the native attribute.
- `controller?`: `ToggleController` — Presses it from anywhere.

## State (`ToggleState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `pressed`: `boolean` — Whether it's pressed.
- `mixed`: `boolean` — Whether it's `"mixed"`, partly pressed.
- `disabled`: `boolean` — Whether it's disabled, by itself, its group or a fieldset around it.

## Options (`ToggleGroup`)

- `value?`: `T[] | undefined` — The pressed toggles' values.
- `defaultValue?`: `T[] | undefined` (default `[]`) — The toggles pressed at first, when uncontrolled.
- `onValueChange?`: `((value: T[], details: ChangeDetails<ToggleGroupValueChangeReason>) => void) | undefined` — Runs when a toggle wants to be pressed or unpressed.
- `multiple?`: `boolean | undefined` (default `false`) — Whether several toggles can be pressed at once.
- `deselectable?`: `boolean | undefined` (default `true`) — Whether the pressed toggle can be unpressed when only one may be pressed.
- `disabled?`: `boolean | undefined` (default `false`) — Stops every toggle from being pressed.
- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`) — Which arrow keys move between toggles: left and right, or up and down.
- `loop?`: `boolean | undefined` (default `true`) — Whether arrow keys wrap from the last toggle to the first.
- `controller?`: `ToggleGroupController` — Presses toggles from anywhere.

## State (`ToggleGroupState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `value`: `T[]` — The pressed toggles' values.
- `multiple`: `boolean` — Whether several toggles can be pressed at once.
- `disabled`: `boolean` — Whether the whole group is disabled, by its `disabled` option or a disabled fieldset around it.
- `orientation`: `ToggleGroupOrientation` — The group's `orientation` option, or `"horizontal"` when it's unset or invalid.

## Example

```tsx
import { Toggle } from "@ilha/ui-sdk/toggle";
import { toggle } from "coatx/toggle";

export function DemoToggle() {
  return (
    <Toggle aria-label="Bold" defaultPressed={false} class={toggle()}>
      B
    </Toggle>
  );
}
```

