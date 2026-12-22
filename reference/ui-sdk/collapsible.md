# collapsible

> A panel of content that a button shows and hides.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Collapsible } from "@ilha/ui-sdk/collapsible";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/collapsible` — `collapsible()`, `collapsibleTrigger()`, `collapsibleContent()`, `collapsibleChevron()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Collapsible` (root) — A panel of content that a button shows and hides.
- `CollapsiblePanel` — The content the trigger shows and hides.
- `CollapsibleTrigger` — The button that opens and closes the panel.

## Options (`Collapsible`)

- `disabled?`: `boolean | undefined` (default `false`) — Stops the trigger from opening or closing the panel.
- `onOpenChange?`: `((open: boolean, details: ChangeDetails<CollapsibleOpenChangeReason>) => void) | undefined` — Runs when the panel wants to open or close.
- `onOpenChangeComplete?`: `((open: boolean) => void) | undefined` — Runs once the panel has finished opening or closing, after any animation.
- `open?`: `boolean | undefined` — Whether the panel is open.
- `controller?`: `CollapsibleController` — Opens and closes the panel from anywhere.
- `defaultOpen?`: `boolean | undefined` (default `false`) — Whether the panel is open at first, when uncontrolled.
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

## State (`CollapsibleState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `open`: `boolean` — Whether the panel is open.
- `disabled`: `boolean` — Whether the trigger ignores presses, by its own `disabled` or a disabled fieldset around it.

## Example

```tsx
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ilha/ui-sdk/collapsible";
import { button } from "coatx/button";
import { collapsible, collapsibleContent, collapsibleTrigger } from "coatx/collapsible";

export function DemoCollapsible() {
  return (
    <Collapsible class={collapsible()}>
      <CollapsibleTrigger class={button({ variant: "outline" }) + " " + collapsibleTrigger()}>
        Details
      </CollapsibleTrigger>
      <CollapsiblePanel class={collapsibleContent()}>Hidden until opened.</CollapsiblePanel>
    </Collapsible>
  );
}
```

