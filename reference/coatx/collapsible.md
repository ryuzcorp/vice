# collapsible

> Disclosure trigger, panel, and chevron recipes for @ilha/ui-sdk/collapsible and native details.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { collapsible, collapsibleTrigger, collapsibleContent, collapsibleChevron } from "coatx/collapsible";`

## Recipes

- `collapsibleStyles` — Compiled StyleX style map
- `collapsible()` — Root vertical stack container
- `collapsibleTrigger()` — Disclosure trigger button (`open`, `disabled`)
- `collapsibleContent()` — Expandable content container (`open`)
- `collapsibleChevron()` — Chevron icon slot inside the trigger (`open`)

## Options (`collapsibleTrigger`)

- `open?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Options (`collapsibleContent`)

- `open?`: `boolean | undefined` (default `true`) — Set automatically from data-* on ui-sdk parts.

## Options (`collapsibleChevron`)

- `open?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ilha/ui-sdk/collapsible";
import { collapsible, collapsibleContent, collapsibleTrigger } from "coatx/collapsible";

export const Details = () => (
  <Collapsible defaultOpen={false} class={collapsible()}>
    <CollapsibleTrigger class={collapsibleTrigger()}>
      Toggle details
    </CollapsibleTrigger>
    <CollapsiblePanel class={collapsibleContent()}>Expanded panel content</CollapsiblePanel>
  </Collapsible>
);
```


Also exported: `collapsibleStyles` — compiled StyleX maps for direct composition.
