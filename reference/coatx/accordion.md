# accordion

> Expandable disclosure stack covering both Accordion and Collapsible patterns.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { accordion, accordionItem, accordionHeader, accordionTrigger, accordionContent } from "coatx/accordion";`

## Recipes

- `accordionStyles` — Compiled StyleX style map
- `accordion()` — Root stack container
- `accordionItem()` — Bordered item wrapper
- `accordionHeader()` — Heading wrapper
- `accordionTrigger()` — Expand/collapse button
- `accordionContent()` — Collapsible panel body

## Options (`accordionTrigger`)

- `open?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Options (`accordionContent`)

- `open?`: `boolean | undefined` (default `true`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ilha/ui-sdk/accordion";
import {
  accordion,
  accordionContent,
  accordionHeader,
  accordionItem,
  accordionTrigger,
} from "coatx/accordion";

export const Faq = () => (
  <Accordion defaultValue={["a"]} class={accordion()}>
    <AccordionItem value="a" class={accordionItem()}>
      <AccordionHeader class={accordionHeader()}>
        <AccordionTrigger class={accordionTrigger()}>
          Zero CSS reset?
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel class={accordionContent()}>
        Yes — every rule is atomic and scoped.
      </AccordionPanel>
    </AccordionItem>
  </Accordion>
);
```


Also exported: `accordionStyles` — compiled StyleX maps for direct composition.
