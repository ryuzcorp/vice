# sidebar

> Collapsible application sidebar shell with header, groups, nested sub-menus, badges, and rail.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { sidebarProvider, sidebar, sidebarHeader, sidebarContent, sidebarFooter, sidebarGroup, sidebarGroupLabel, sidebarMenu, sidebarMenuItem, sidebarMenuButton, sidebarMenuBadge, sidebarMenuSub, sidebarSeparator, sidebarRail, sidebarInset, sidebarTrigger } from "coatx/sidebar";`

## Recipes

- `sidebarStyles` — Compiled StyleX style map
- `sidebarProvider()` — Root flex layout shell
- `sidebar()` — Collapsible `<aside>` container (`side`: `"left"`, `"right"`; `variant`: `"sidebar"`, `"floating"`, `"inset"`; `collapsed`)
- `sidebarHeader()` — Top header region
- `sidebarContent()` — Scrollable navigation body
- `sidebarFooter()` — Bottom footer region
- `sidebarGroup()` — Logical navigation section
- `sidebarGroupLabel()` — Muted group label
- `sidebarMenu()` — Vertical navigation `<ul>`
- `sidebarMenuItem()` — Individual `<li>` item
- `sidebarMenuButton()` — Interactive row (`active`, `size`: `"sm"`, `"default"`, `"lg"`; `disabled`)
- `sidebarMenuBadge()` — Trailing tabular-nums badge
- `sidebarMenuSub()` — Indented nested sub-menu list
- `sidebarSeparator()` — Horizontal section divider
- `sidebarRail()` — Edge resize / toggle rail
- `sidebarInset()` — Adjacent main workspace canvas
- `sidebarTrigger()` — Compact collapse toggle button

## Options (`sidebar`)

- `side?`: `"right" | "left" | undefined` (default `"left"`)
- `variant?`: `"sidebar" | "floating" | "inset" | undefined` (default `"sidebar"`)
- `collapsed?`: `boolean | undefined` (default `false`)

## Options (`sidebarMenuButton`)

- `active?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `size?`: `"default" | "sm" | "lg" | undefined` (default `"default"`)
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.

## Example

```tsx
import {
  sidebar,
  sidebarContent,
  sidebarFooter,
  sidebarGroup,
  sidebarGroupLabel,
  sidebarHeader,
  sidebarInset,
  sidebarMenu,
  sidebarMenuBadge,
  sidebarMenuButton,
  sidebarMenuItem,
  sidebarProvider,
  sidebarTrigger,
} from "coatx/sidebar";
```


Also exported: `sidebarStyles` — compiled StyleX maps for direct composition.
