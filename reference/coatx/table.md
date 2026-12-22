# table

> Responsive semantic table with hoverable and selectable rows.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { tableContainer, table, tableHeader, tableBody, tableFooter, tableRow, tableHead, tableCell, tableCaption } from "coatx/table";`

## Recipes

- `tableStyles` — Compiled StyleX style map
- `tableContainer()` — Horizontally scrollable wrapper
- `table()` — Semantic `<table>`
- `tableHeader()` — `<thead>` section
- `tableBody()` — `<tbody>` section
- `tableFooter()` — `<tfoot>` summary section
- `tableRow()` — `<tr>` row with optional selected state
- `tableHead()` — `<th>` column header
- `tableCell()` — `<td>` data cell
- `tableCaption()` — `<caption>` element

## Options (`tableRow`)

- `selected?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import {
  table,
  tableBody,
  tableCell,
  tableContainer,
  tableHead,
  tableHeader,
  tableRow,
} from "coatx/table";

export const SimpleTable = () => (
  <div class={tableContainer()}>
    <table class={table()}>
      <thead class={tableHeader()}>
        <tr class={tableRow()}>
          <th class={tableHead()}>Name</th>
        </tr>
      </thead>
      <tbody class={tableBody()}>
        <tr class={tableRow({ selected: true })}>
          <td class={tableCell()}>coatx</td>
        </tr>
      </tbody>
    </table>
  </div>
);
```


Also exported: `tableStyles` — compiled StyleX maps for direct composition.
