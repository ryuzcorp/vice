# toast

> The stack of toasts, with one live region for all of them.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { ToastRegion } from "@ilha/ui-sdk/toast";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/toast` — `toastRegion()`, `toast()`, `toastTitle()`, `toastDescription()`, `toastAction()`, `toastClose()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `ToastRegion` (root) — The stack of toasts, with one live region for all of them.
- `Region` — A toast region that renders in place.
- `Toast` — One toast.
- `ToastAction` — Runs the toast's action.
- `ToastClose` — Dismisses the toast.
- `ToastDescription` — More about the toast.
- `ToastProgress` — A progress bar for timed toasts.
- `ToastTitle` — What the toast is about.

## Options (`ToastRegion`)

- `toaster?`: `Toaster<any> | undefined` (default `the shared `toast``) — The queue it shows.
- `side?`: `"bottom" | "top" | undefined` (default `"bottom"`) — The edge of the viewport it sits on.
- `align?`: `"start" | "end" | "center" | undefined` (default `"end"`) — Where along that edge.
- `maxVisible?`: `number | undefined` (default `3`) — How many toasts show at once.
- `expanded?`: `boolean | undefined` (default `false`) — Whether the stack is always expanded.
- `shortcut?`: `string | null | undefined` (default `"F6"`) — The key that moves focus into the region and back, like `"F6"` or `"alt+t"`.
- `pendingAnnouncement?`: `string | undefined` (default `"Loading"`) — What screen readers hear once a toast's action or close button has been pending for a second, so a slow action doesn't pass in silence.
- `container?`: `unknown` — Where the region renders.

## State (`ToastRegionState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `side`: `"bottom" | "top"` — The edge it sits on.
- `align`: `"start" | "end" | "center"` — Where along that edge.
- `expanded`: `boolean` — Whether the stack is expanded.
- `toasts`: `readonly ToastItem<unknown>[]` — The toasts to render, newest first, including ones animating out.

## Example

```tsx
import { ToastRegion, createToaster } from "@ilha/ui-sdk/toast";
import { Button } from "@ilha/ui-sdk/button";
import { button } from "coatx/button";
import { toastRegion } from "coatx/toast";

const toaster = createToaster();

export function DemoToast() {
  return (
    <>
      <Button class={button({ variant: "outline" })} onclick={() => void toaster("Saved")}>Save</Button>
      <ToastRegion toaster={toaster} class={toastRegion()} />
    </>
  );
}
```

