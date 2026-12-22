# toast

> Live stacked toast notifications with auto-dismiss, hover-to-pause, swipe dismissal, actions, and promise states.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { toastRegion, toast, toastTitle, toastDescription, toastAction, toastClose } from "coatx/toast";`

## Recipes

- `toastStyles` — Compiled StyleX style map
- `toastRegion()` — Viewport toast stack container (`stacked`, `expanded`)
- `toast()` — Notification card recipe (`variant`, `stacked`, `front`, `expanded`, `leaving`)
- `toastTitle()` — Heading slot
- `toastDescription()` — Body copy slot
- `toastAction()` — Inline action button
- `toastClose()` — Dismiss button

## Options (`toastRegion`)

- `expanded?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `stacked?`: `boolean | undefined` (default `false`)

## Options (`toast`)

- `variant?`: `"default" | "destructive" | "success" | "warning" | "info" | "error" | "loading" | undefined` (default `"default"`)
- `stacked?`: `boolean | undefined` (default `false`)
- `front?`: `boolean | undefined` (default `true`)
- `expanded?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `leaving?`: `boolean | undefined` (default `false`)

## Example

```tsx
import {
  createToaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from "@ilha/ui-sdk/toast";
import { button } from "coatx/button";
import {
  toast,
  toastAction,
  toastClose,
  toastDescription,
  toastRegion,
  toastTitle,
} from "coatx/toast";

const toaster = createToaster({ duration: 5000 });

export const Notifications = () => (
  <>
    <button
      type="button"
      class={button({ variant: "outline" })}
      onclick={() =>
        toaster("Event created", {
          action: { label: "Undo", onAction: () => {} },
          description: "Sunday, December 3 at 9:00 AM",
        })
      }
    >
      Show Toast
    </button>

    <ToastRegion
      toaster={toaster}
      side="bottom"
      align="end"
      maxVisible={3}
      class={toastRegion({ stacked: true })}
    >
      {(_data, item) => (
        <Toast
          class={toast({ stacked: true })}
        >
          <div>
            <ToastTitle class={toastTitle()} />
            <ToastDescription class={toastDescription()} />
          </div>
          {item.toast.action && <ToastAction class={toastAction()} />}
          <ToastClose aria-label="Dismiss" class={toastClose()}>
            ×
          </ToastClose>
        </Toast>
      )}
    </ToastRegion>
  </>
);
```


Also exported: `toastStyles` — compiled StyleX maps for direct composition.
