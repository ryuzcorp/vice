# hover-card

> Floating rich preview surface opening on pointer hover or keyboard focus rest.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { hoverCardContent } from "coatx/hover-card";`

## Recipes

- `hoverCardStyles` — Compiled StyleX style map
- `hoverCardContent()` — Hover card panel recipe

## Example

```tsx
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ilha/ui-sdk/hover-card";
import { hoverCardContent } from "coatx/hover-card";

export const ProfilePreview = () => (
  <HoverCard delay={200}>
    <HoverCardTrigger href="#coatx">@ilhajs/coatx</HoverCardTrigger>
    <HoverCardContent sideOffset={8} class={hoverCardContent()}>
      Framework-neutral shadcn/ui styling ported to StyleX.
    </HoverCardContent>
  </HoverCard>
);
```


Also exported: `hoverCardStyles` — compiled StyleX maps for direct composition.
