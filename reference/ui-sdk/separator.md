# separator

> A line between groups of content, announced as a separator unless it's `decorative`.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Separator } from "@ilha/ui-sdk/separator";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/separator` — `separator()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Separator` (root) — A line between groups of content, announced as a separator unless it's `decorative`.

## Options (`Separator`)

- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`) — Which way the line runs.
- `decorative?`: `boolean | undefined` (default `false`) — Hides the separator from assistive technology with `role="none"`, for a line that's only visual.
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

## State (`SeparatorState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `orientation`: `SeparatorOrientation` — Which way the line runs.

## Example

```tsx
import { Separator } from "@ilha/ui-sdk/separator";
import { separator } from "coatx/separator";

export function DemoSeparator() {
  return <Separator class={separator()} />;
}
```

