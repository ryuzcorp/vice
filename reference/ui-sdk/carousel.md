# carousel

> A region of slides that scroll a page at a time.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Carousel } from "@ilha/ui-sdk/carousel";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/carousel` — `carousel()`, `carouselViewport()`, `carouselContent()`, `carouselItem()`, `carouselPrevious()`, `carouselNext()`, `carouselDots()`, `carouselDot()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Carousel` (root) — A region of slides that scroll a page at a time.
- `CarouselContent` — The row, or column, of slides inside the viewport.
- `CarouselIndicator` — Shows a page and goes to it.
- `CarouselIndicatorGroup` — The indicators, as a tablist with one tab stop.
- `CarouselItem` — One slide.
- `CarouselNext` — Goes to the next page.
- `CarouselPlayToggle` — Starts and stops rotation.
- `CarouselPrevious` — Goes to the previous page.
- `CarouselViewport` — The scrolling window onto the slides.

## Options (`Carousel`)

- `page?`: `number | undefined` — The current page, from 1.
- `defaultPage?`: `number | undefined` (default `1`) — The page it starts on, from 1, when uncontrolled.
- `onPageChange?`: `((page: number, details: ChangeDetails<CarouselPageChangeReason>) => void) | undefined` — Runs when the page wants to change.
- `onPageChangeComplete?`: `((page: number) => void) | undefined` — Runs once the slides come to rest on a page, after a spring, a drag or a scroll, with that page.
- `playing?`: `boolean | undefined` — Whether it rotates through the pages on its own.
- `defaultPlaying?`: `boolean | undefined` (default `false`) — Whether it starts rotating, when uncontrolled.
- `onPlayingChange?`: `((playing: boolean, details: ChangeDetails<CarouselPlayingChangeReason>) => void) | undefined` — Runs when rotation wants to start or stop.
- `interval?`: `number | undefined` (default `5000`) — How long each page shows while rotating, in ms.
- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`) — Which way the slides scroll, and which arrow keys page.
- `align?`: `"start" | "end" | "center" | undefined` (default `"start"`) — Where a page lines up in the viewport.
- `slidesPerPage?`: `number | "auto" | undefined` (default `1`) — How many slides one page holds: Next moves this many, and each indicator stands for this many.
- `loop?`: `boolean | undefined` (default `false`) — Whether the slides go round: Next on the last page goes to the first, which comes in after the last, and a swipe back from the first page reaches the last.
- `skipSnaps?`: `boolean | undefined` (default `false`) — Whether a fast swipe can pass over pages.
- `dragFree?`: `boolean | undefined` (default `false`) — Whether swipes and drags coast to wherever they stop instead of a page.
- `drag?`: `boolean | undefined` (default `true`) — Whether swiping, dragging and scrolling move the slides.
- `disabled?`: `boolean | undefined` (default `false`) — Whether it stops being a carousel for now, like at a breakpoint where the slides lay out as a grid.
- `controller?`: `CarouselController` — Pages the carousel from anywhere.

## State (`CarouselState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `page`: `number` — The current page, from 1.
- `pageCount`: `number | null` — How many pages there are, or null before the slides are measured, like on the server.
- `playing`: `boolean` — Whether it rotates on its own.
- `orientation`: `CarouselOrientation` — Which way the slides scroll.
- `canPrevious`: `boolean` — Whether there's a previous page, always with `loop`.
- `canNext`: `boolean` — Whether there's a next page, always with `loop`.

## Example

```tsx
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, CarouselViewport } from "@ilha/ui-sdk/carousel";
import { button } from "coatx/button";
import { carousel, carouselContent, carouselItem, carouselViewport } from "coatx/carousel";

export function DemoCarousel() {
  return (
    <Carousel class={carousel()}>
      <CarouselViewport class={carouselViewport()}>
        <CarouselContent class={carouselContent()}>
          <CarouselItem class={carouselItem()}>Slide one</CarouselItem>
          <CarouselItem class={carouselItem()}>Slide two</CarouselItem>
        </CarouselContent>
      </CarouselViewport>
      <CarouselPrevious class={button({ variant: "outline", size: "icon" })}>‹</CarouselPrevious>
      <CarouselNext class={button({ variant: "outline", size: "icon" })}>›</CarouselNext>
    </Carousel>
  );
}
```

