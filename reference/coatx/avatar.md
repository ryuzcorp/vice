# avatar

> Circular user avatar frame with image and fallback initials slots.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { avatar, avatarImage, avatarFallback } from "coatx/avatar";`

## Recipes

- `avatarStyles` — Compiled StyleX style map
- `avatar()` — Avatar frame recipe
- `avatarImage()` — Avatar `<img>` recipe
- `avatarFallback()` — Fallback initials slot

## Options (`avatar`)

- `size?`: `"default" | "sm" | "lg" | undefined` (default `"default"`)

## Example

```tsx
import { Avatar, AvatarFallback } from "@ilha/ui-sdk/avatar";
import { avatar, avatarFallback } from "coatx/avatar";

export const UserAvatar = () => (
  <Avatar class={avatar({ size: "lg" })}>
    <AvatarFallback class={avatarFallback()}>CX</AvatarFallback>
  </Avatar>
);
```


Also exported: `avatarStyles` — compiled StyleX maps for direct composition.
