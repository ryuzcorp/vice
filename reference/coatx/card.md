# card

> Structured surface container with header, title, description, action, content, and footer slots.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { card, cardHeader, cardTitle, cardDescription, cardAction, cardContent, cardFooter } from "coatx/card";`

## Recipes

- `cardStyles` — Compiled StyleX style map
- `card()` — Card surface container
- `cardHeader()` — Header grid (title, description, optional action)
- `cardTitle()` — Heading slot
- `cardDescription()` — Muted subtitle slot
- `cardAction()` — Top-right action slot
- `cardContent()` — Body content wrapper
- `cardFooter()` — Footer row

## Example

```tsx
import { card, cardContent, cardDescription, cardFooter, cardHeader, cardTitle } from "coatx/card";

export const SummaryCard = () => (
  <div class={card()}>
    <div class={cardHeader()}>
      <h3 class={cardTitle()}>Release</h3>
      <p class={cardDescription()}>Ready to deploy.</p>
    </div>
    <div class={cardContent()}>All checks passed.</div>
    <div class={cardFooter()}>Updated just now</div>
  </div>
);
```


Also exported: `cardStyles` — compiled StyleX maps for direct composition.
