# pagination

> Page navigation bar with active page styling and ellipsis slot.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { pagination, paginationContent, paginationItem, paginationLink, paginationEllipsis } from "coatx/pagination";`

## Recipes

- `paginationStyles` — Compiled StyleX style map
- `pagination()` — Root `<nav>` landmark
- `paginationContent()` — Horizontal `<ul>` list
- `paginationItem()` — `<li>` slot
- `paginationLink()` — Page link or step button
- `paginationEllipsis()` — Gap ellipsis slot

## Options (`paginationLink`)

- `active?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `size?`: `"default" | "icon" | undefined` (default `"icon"`)
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import {
  Pagination,
  PaginationItem,
  PaginationLink,
  PaginationList,
} from "@ilha/ui-sdk/pagination";
import { pagination, paginationContent, paginationItem, paginationLink } from "coatx/pagination";

export const Pages = () => (
  <Pagination aria-label="Pages" pageCount={5} defaultPage={1} class={pagination()}>
    <PaginationList class={paginationContent()}>
      <PaginationItem class={paginationItem()}>
        <PaginationLink page={1} class={paginationLink()} />
      </PaginationItem>
    </PaginationList>
  </Pagination>
);
```


Also exported: `paginationStyles` — compiled StyleX maps for direct composition.
