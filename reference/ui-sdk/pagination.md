# pagination

> A navigation landmark around the page links.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Pagination } from "@ilha/ui-sdk/pagination";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/pagination` — `pagination()`, `paginationContent()`, `paginationItem()`, `paginationLink()`, `paginationEllipsis()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Pagination` (root) — A navigation landmark around the page links.
- `PaginationEllipsis` — A gap in the range.
- `PaginationFirst` — Goes to the first page.
- `PaginationItem` — One entry in the list, around a link, a step or an ellipsis.
- `PaginationLast` — Goes to the last page.
- `PaginationLink` — A page.
- `PaginationList` — The list of pages and steps.
- `PaginationNext` — Goes to the next page.
- `PaginationPrevious` — Goes to the previous page.

## Options (`Pagination`)

- `page?`: `number | undefined` — The current page, from 1.
- `defaultPage?`: `number | undefined` (default `1`) — The page it starts on, when uncontrolled.
- `onPageChange?`: `((page: number, details: ChangeDetails<PaginationPageChangeReason>) => void) | undefined` — Runs when the page wants to change: a page link (`"item-press"`), the Previous, Next, First or Last part, or a controller (`"imperative"`).
- `pageCount?`: `number | undefined` — How many pages there are.
- `total?`: `number | undefined` — How many items there are, for `pageCount` from `pageSize`.
- `pageSize?`: `number | undefined` (default `10`) — How many items fit on a page, with `total`.
- `siblings?`: `number | undefined` (default `1`) — How many pages show on each side of the current one.
- `boundaries?`: `number | undefined` (default `1`) — How many pages always show at each end.
- `getHref?`: `((page: number) => string) | undefined` — The URL of a page.
- `disabled?`: `boolean | undefined` (default `false`) — Whether every page and step does nothing, like a step at its end.
- `controller?`: `PaginationController` — Pages it from anywhere.

## State (`PaginationState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `page`: `number` — The current page, from 1.
- `pageCount`: `number` — How many pages there are.
- `items`: `PaginationRangeItem[]` — The pages to show, with an ellipsis for each gap.

## Example

```tsx
import { Pagination, PaginationLink, PaginationList, PaginationNext, PaginationPrevious } from "@ilha/ui-sdk/pagination";
import { pagination, paginationContent, paginationItem, paginationLink } from "coatx/pagination";

export function DemoPagination() {
  return (
    <Pagination page={2} total={10} class={pagination()}>
      <PaginationList class={paginationContent()}>
        <PaginationPrevious class={paginationLink()}>‹</PaginationPrevious>
        <PaginationLink page={2} class={paginationItem() + " " + paginationLink()}>2</PaginationLink>
        <PaginationNext class={paginationLink()}>›</PaginationNext>
      </PaginationList>
    </Pagination>
  );
}
```

