# typography

> Opt-in prose and heading recipes with zero global element resets.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { h1, h2, h3, h4, p, lead, large, small, muted, blockquote, inlineCode, list } from "coatx/typography";`

## Recipes

- `typographyStyles` — Compiled StyleX style map
- `h1()` — h1 recipe.
- `h2()` — h2 recipe.
- `h3()` — h3 recipe.
- `h4()` — h4 recipe.
- `p()` — p recipe.
- `lead()` — lead recipe.
- `large()` — large recipe.
- `small()` — small recipe.
- `muted()` — muted recipe.
- `blockquote()` — Bordered italic quotation
- `inlineCode()` — Monospace inline code chip
- `list()` — Bulleted prose list

## Example

```tsx
import {
  blockquote,
  h1,
  h2,
  h3,
  h4,
  inlineCode,
  large,
  lead,
  list,
  muted,
  p,
  small,
} from "coatx/typography";

export const Article = () => (
  <article>
    <h1 class={h1()}>Zero-reset typography</h1>
    <p class={lead()}>Opt in element by element without global CSS resets.</p>
    <p class={p()}>
      Spread <code class={inlineCode()}>coatx/typography</code> recipes onto any heading, paragraph,
      blockquote, or list.
    </p>
  </article>
);
```


Also exported: `typographyStyles` — compiled StyleX maps for direct composition.
