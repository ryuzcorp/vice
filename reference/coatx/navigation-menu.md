# navigation-menu

> Horizontal site navigation menu recipes with animated dropdown panels and active links.

**Package:** `coatx@0.1.0-beta.4`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { navigationMenu, navigationMenuList, navigationMenuItem, navigationMenuTrigger, navigationMenuContent, navigationMenuLink, navigationMenuViewport, navigationMenuIndicator } from "coatx/navigation-menu";`

## Recipes

- `navigationMenuStyles` — Compiled StyleX style map
- `navigationMenu()` — Root `<nav>` wrapper
- `navigationMenuList()` — Horizontal `<ul>` trigger list
- `navigationMenuItem()` — Relative `<li>` wrapper
- `navigationMenuTrigger()` — Top-level menu trigger button (`open`, `disabled`)
- `navigationMenuContent()` — Origin-aware dropdown panel
- `navigationMenuLink()` — Link slot (`active?: boolean`)
- `navigationMenuViewport()` — Shared dropdown viewport surface
- `navigationMenuIndicator()` — Active trigger indicator

## Options (`navigationMenuTrigger`)

- `open?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Options (`navigationMenuLink`)

- `active?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import {
  navigationMenu,
  navigationMenuContent,
  navigationMenuItem,
  navigationMenuLink,
  navigationMenuList,
  navigationMenuTrigger,
} from "coatx/navigation-menu";
```


Also exported: `navigationMenuStyles` — compiled StyleX maps for direct composition.
