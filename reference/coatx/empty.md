# empty

> Dashed zero-data and empty-state recipes with icon media slot and call-to-action area.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { empty, emptyHeader, emptyMedia, emptyTitle, emptyDescription, emptyContent } from "coatx/empty";`

## Recipes

- `emptyStyles` — Compiled StyleX style map
- `empty()` — Dashed empty-state container
- `emptyHeader()` — Centered media, title, and description column
- `emptyMedia()` — Icon or artwork slot (`variant`: `"default"`, `"icon"`)
- `emptyTitle()` — Empty-state headline
- `emptyDescription()` — Balanced muted copy
- `emptyContent()` — Centered action / CTA region

## Options (`emptyMedia`)

- `variant?`: `"default" | "icon" | undefined` (default `"default"`)

## Example

```tsx
import { button } from "coatx/button";
import {
  empty,
  emptyContent,
  emptyDescription,
  emptyHeader,
  emptyMedia,
  emptyTitle,
} from "coatx/empty";

export const EmptyProjects = () => (
  <div class={empty()}>
    <div class={emptyHeader()}>
      <div class={emptyMedia({ variant: "icon" })}>✦</div>
      <h3 class={emptyTitle()}>No projects yet</h3>
      <p class={emptyDescription()}>Create your first workspace to get started.</p>
    </div>
    <div class={emptyContent()}>
      <button type="button" class={button({ size: "sm" })}>
        Create project
      </button>
    </div>
  </div>
);
```


Also exported: `emptyStyles` — compiled StyleX maps for direct composition.
