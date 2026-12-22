# timeline

> Events in order, each with a marker on the line through them.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Timeline } from "@ilha/ui-sdk/timeline";`

Import any other part you render by name from the same module.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Timeline` (root) — Events in order, each with a marker on the line through them.
- `TimelineConnector` — The line between two markers.
- `TimelineDescription` — More about its item.
- `TimelineItem` — One event, with its marker, time, title and description.
- `TimelineMarker` — The dot on the line for its item.
- `TimelineTime` — When its item happened.
- `TimelineTitle` — What its item is.

## Options (`Timeline`)

- `loop?`: `boolean | undefined` (default `true`) — Whether arrow keys wrap from the last event to the first.
- `controller?`: `TimelineController` — Focuses an event from anywhere.
- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"vertical"`) — Which arrow keys move between events: up and down, or left and right.
- `feed?`: `boolean | undefined` (default `false`) — Whether the events are a feed that loads more as people scroll, rather than a list.
- `busy?`: `boolean | undefined` (default `false`) — Whether a feed is loading or changing events, which sets `aria-busy` so screen readers wait until it's done.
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

## State (`TimelineState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `orientation`: `TimelineOrientation` — Which way the events run.
- `feed`: `boolean` — Whether the events are a feed rather than a list.
- `busy`: `boolean` — Whether a feed is loading or changing events.

## Example

```tsx
import { Timeline, TimelineDescription, TimelineItem, TimelineMarker, TimelineTime, TimelineTitle } from "@ilha/ui-sdk/timeline";

export function DemoTimeline() {
  return (
    <Timeline>
      <TimelineItem>
        <TimelineMarker />
        <TimelineTime datetime="2026-12-20">Dec 20</TimelineTime>
        <TimelineTitle>Shipped</TimelineTitle>
        <TimelineDescription>First release went out.</TimelineDescription>
      </TimelineItem>
    </Timeline>
  );
}
```

