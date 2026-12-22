# button

> A button, or a link or any element that acts as one through `render`.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Button } from "@ilha/ui-sdk/button";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/button` — `button()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Button` (root) — A button, or a link or any element that acts as one through `render`.

## Options (`Button`)

- `focusableWhenDisabled?`: `boolean | undefined` (default `false`) — Keeps a disabled button in the tab order with `aria-disabled` instead of the native attribute, so it can hold focus while it becomes disabled and host a tooltip that says why.
- `type?`: `"reset" | "button" | "submit" | undefined` (default `"button"`) — What a native button does in a form: `"submit"` submits it and `"reset"` resets it.
- `pendingAnnouncement?`: `string | undefined` (default `"Loading"`) — What screen readers hear once the button has been pending for a second, so a slow action doesn't pass in silence.
- `onClick?`: `((event: Targeted<…>` — Runs when the button is pressed.

## State (`ButtonState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `disabled`: `boolean` — Whether it's disabled, by the `disabled` option or a disabled fieldset around it.
- `pending`: `boolean` — Whether the Promise the last press returned is still running.
- `error`: `unknown` — Why the last press failed: what its handler threw, or its Promise rejected with.

## Example

```tsx
import { Button } from "@ilha/ui-sdk/button";
import { button } from "coatx/button";

export function DemoButton() {
  return (
    <Button pendingAnnouncement="Saving" class={button({ variant: "default" })}>
      Save changes
    </Button>
  );
}
```

