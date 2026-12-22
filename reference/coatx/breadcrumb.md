# breadcrumb

> Hierarchical trail with links, current page label, separators, and ellipsis.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { breadcrumb, breadcrumbList, breadcrumbItem, breadcrumbLink, breadcrumbPage, breadcrumbSeparator, breadcrumbEllipsis } from "coatx/breadcrumb";`

## Recipes

- `breadcrumbStyles` — Compiled StyleX style map
- `breadcrumb()` — Root `<nav>` wrapper
- `breadcrumbList()` — Ordered `<ol>` trail
- `breadcrumbItem()` — `<li>` crumb slot
- `breadcrumbLink()` — Ancestor link
- `breadcrumbPage()` — Current page label
- `breadcrumbSeparator()` — Crumb divider
- `breadcrumbEllipsis()` — Collapsed path indicator

## Example

```tsx
import {
  breadcrumb,
  breadcrumbItem,
  breadcrumbLink,
  breadcrumbList,
  breadcrumbPage,
  breadcrumbSeparator,
} from "coatx/breadcrumb";

export const Trail = () => (
  <nav aria-label="Breadcrumb" class={breadcrumb()}>
    <ol class={breadcrumbList()}>
      <li class={breadcrumbItem()}>
        <a href="/" class={breadcrumbLink()}>
          Docs
        </a>
      </li>
      <li class={breadcrumbSeparator()} aria-hidden="true">
        /
      </li>
      <li class={breadcrumbItem()}>
        <span class={breadcrumbPage()} aria-current="page">
          Breadcrumb
        </span>
      </li>
    </ol>
  </nav>
);
```


Also exported: `breadcrumbStyles` — compiled StyleX maps for direct composition.
