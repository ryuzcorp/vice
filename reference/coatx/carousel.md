# carousel

> Touch-friendly scroll-snap carousel recipes with navigation controls and indicator dots.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { carousel, carouselViewport, carouselContent, carouselItem, carouselPrevious, carouselNext, carouselDots, carouselDot } from "coatx/carousel";`

## Recipes

- `carouselStyles` — Compiled StyleX style map
- `carousel()` — Relative carousel region container
- `carouselViewport()` — Scroll-snap viewport (`orientation`: `"horizontal"`, `"vertical"`)
- `carouselContent()` — Flex track holding slides (`orientation`)
- `carouselItem()` — Individual snap-aligned slide (`orientation`)
- `carouselPrevious()` — Floating previous-slide circular button
- `carouselNext()` — Floating next-slide circular button
- `carouselDots()` — Centered pagination dot row
- `carouselDot()` — Pagination indicator (`active?: boolean`)

## Options (`carouselViewport`)

- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`)

## Options (`carouselContent`)

- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`)

## Options (`carouselItem`)

- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`)

## Options (`carouselDot`)

- `active?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import {
  carousel,
  carouselContent,
  carouselDot,
  carouselDots,
  carouselItem,
  carouselNext,
  carouselPrevious,
  carouselViewport,
} from "coatx/carousel";
```


Also exported: `carouselStyles` — compiled StyleX maps for direct composition.
