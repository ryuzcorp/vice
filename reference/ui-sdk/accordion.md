# accordion

> A stack of items that each open a section of content.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Accordion } from "@ilha/ui-sdk/accordion";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/accordion` — `accordion()`, `accordionItem()`, `accordionHeader()`, `accordionTrigger()`, `accordionContent()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Accordion` (root) — A stack of items that each open a section of content.
- `AccordionHeader` — A heading around the trigger, so screen readers can move between items by heading.
- `AccordionItem` — One item: a header with its trigger, and the panel the trigger opens.
- `AccordionPanel` — The content its item's trigger shows and hides.
- `AccordionTrigger` — The button that opens and closes its item's panel.

## Options (`Accordion`)

- `value?`: `A[] | undefined`
- `defaultValue?`: `A[] | undefined`
- `onValueChange?`: `((value: A[], details: { reason: "trigger-press"; event?: MouseEvent | KeyboardEvent | TouchEvent | undefined; source: …`
- `multiple?`: `boolean | undefined`
- `collapsible?`: `boolean | undefined`
- `disabled?`: `boolean | undefined`
- `keepMounted?`: `boolean | undefined`
- `hiddenUntilFound?`: `boolean | undefined`
- `controller?`: `AccordionController`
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

## State (`AccordionState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `value`: `T[]` — The open items' values.
- `disabled`: `boolean` — Whether the whole accordion is disabled, by its `disabled` option or a disabled fieldset around it.
- `multiple`: `boolean` — Whether several items can be open at once.

## Example

```tsx
import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from "@ilha/ui-sdk/accordion";
import { accordion, accordionContent, accordionHeader, accordionItem, accordionTrigger } from "coatx/accordion";

export function DemoAccordion() {
  return (
    <Accordion defaultValue={["a"]} class={accordion()}>
      <AccordionItem value="a" class={accordionItem()}>
        <AccordionHeader class={accordionHeader()}>
          <AccordionTrigger class={accordionTrigger()}>Notifications</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel class={accordionContent()}>Pick what pings you.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="b" class={accordionItem()}>
        <AccordionHeader class={accordionHeader()}>
          <AccordionTrigger class={accordionTrigger()}>Privacy</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel class={accordionContent()}>Control who sees you.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
```

