# avatar

> The root: a box for the image and its fallback.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Avatar } from "@ilha/ui-sdk/avatar";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/avatar` — `avatar()`, `avatarImage()`, `avatarFallback()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Avatar` (root) — The root: a box for the image and its fallback.
- `AvatarFallback` — Shown while there's no loaded image, after its `delay`.
- `AvatarImage` — A real <img>, hidden until it loads.

## Options (`Avatar`)

- `onLoadingStatusChange?`: `((status: AvatarLoadingStatus, details: ChangeDetails<AvatarLoadingStatusChangeReason>) => void) | undefined` — Runs when the image's loading status changes: `"loading"` when it gets a source, `"loaded"`, `"error"`, and `"idle"` when it leaves the page.
- `fallbackDelay?`: `number | undefined`
- `id?`: `string | number | boolean | null | undefined`
- `title?`: `string | number | boolean | null | undefined`
- `lang?`: `string | number | boolean | null | undefined`
- `dir?`: `string | number | boolean | null | undefined`
- `hidden?`: `string | number | boolean | null | undefined`
- `tabindex?`: `string | number | null | undefined`
- `role?`: `string | number | boolean | null | undefined`
- `slot?`: `string | number | boolean | null | undefined`
- `part?`: `string | number | boolean | null | undefined`
- `accesskey?`: `string | number | boolean | null | undefined`
- `contenteditable?`: `string | number | boolean | null | undefined`
- `draggable?`: `string | number | boolean | null | undefined`
- `spellcheck?`: `string | number | boolean | null | undefined`
- `translate?`: `string | number | boolean | null | undefined`
- `inert?`: `string | number | boolean | null | undefined`
- `popover?`: `string | number | boolean | null | undefined`
- `autofocus?`: `string | number | boolean | null | undefined`

## State (`AvatarState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `loadingStatus`: `AvatarLoadingStatus` — Where the image is: `"idle"`, `"loading"`, `"loaded"` or `"error"`.

## Example

```tsx
import { Avatar, AvatarFallback, AvatarImage } from "@ilha/ui-sdk/avatar";
import { avatar, avatarFallback, avatarImage } from "coatx/avatar";

export function DemoAvatar() {
  return (
    <Avatar class={avatar()}>
      <AvatarImage src="/avatar.jpg" alt="Ada" class={avatarImage()} />
      <AvatarFallback class={avatarFallback()}>A</AvatarFallback>
    </Avatar>
  );
}
```

