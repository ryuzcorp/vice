# navigation-menu

> A <nav> landmark.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { NavigationMenu } from "@ilha/ui-sdk/navigation-menu";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/navigation-menu` — `navigationMenu()`, `navigationMenuList()`, `navigationMenuItem()`, `navigationMenuTrigger()`, `navigationMenuContent()`, `navigationMenuLink()`, `navigationMenuViewport()`, `navigationMenuIndicator()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `NavigationMenu` (root) — A <nav> landmark.
- `NavigationMenuContent` — Renders inside `<NavigationMenuViewport>` when one is mounted, or inline in place while its item is open.
- `NavigationMenuIndicator` — Sits under the open trigger, or under the link with `current` while every panel is closed.
- `NavigationMenuItem` — One item: a link, or a trigger and the content it opens.
- `NavigationMenuLink` — A link.
- `NavigationMenuLinkIcon` — An icon inside a link.
- `NavigationMenuList` — The list of top-level items.
- `NavigationMenuTrigger` — The button that opens its item's content.
- `NavigationMenuViewport` — The one panel every content renders into.

## Options (`NavigationMenu`)

- `container?`: `Element | DocumentFragment | null | undefined` — Renders the popup into this element instead of in place, like a container inside a shadow root or an iframe.
- `value?`: `T | null | undefined` — The open item's value.
- `defaultValue?`: `T | null | undefined` (default `null`) — The item open at first, when uncontrolled.
- `onValueChange?`: `((value: T | null, details: ChangeDetails<NavigationMenuValueChangeReason>) => void) | undefined` — Runs when an item wants to open or the open one to close.
- `onOpenChangeComplete?`: `((open: boolean) => void) | undefined` — Runs once the menu has finished opening or closing, after any animation.
- `delay?`: `number | undefined` (default `50`) — Milliseconds the pointer rests on a trigger before its panel opens.
- `closeDelay?`: `number | undefined` (default `50`) — Milliseconds before the open panel closes once the pointer leaves its trigger and the panel.
- `openOnHover?`: `boolean | undefined` (default `true`) — Whether resting the pointer on a trigger opens its panel.
- `closeOnSelect?`: `boolean | undefined` (default `true`) — Whether pressing a link closes the menu, like after a client-side route change.
- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`) — Which arrow keys move between the top-level items, and the side panels open on: below a horizontal menu, beside a vertical one.
- `controller?`: `NavigationMenuController` — Opens and closes panels from anywhere.

## State (`NavigationMenuState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `value`: `T | null` — The open item's value, or null.
- `open`: `boolean` — Whether a panel is open.
- `orientation`: `NavigationMenuOrientation` — The menu's `orientation` option, or `"horizontal"` when it's unset or invalid.
- `nested`: `boolean` — Whether the menu sits inside another one's content.

## Example

```tsx
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@ilha/ui-sdk/navigation-menu";
import { navigationMenu, navigationMenuContent, navigationMenuItem, navigationMenuLink, navigationMenuList, navigationMenuTrigger } from "coatx/navigation-menu";

export function DemoNavigationMenu() {
  return (
    <NavigationMenu class={navigationMenu()}>
      <NavigationMenuList class={navigationMenuList()}>
        <NavigationMenuItem value="docs" class={navigationMenuItem()}>
          <NavigationMenuTrigger class={navigationMenuTrigger()}>Docs</NavigationMenuTrigger>
          <NavigationMenuContent class={navigationMenuContent()}>
            <NavigationMenuLink href="/docs" class={navigationMenuLink()}>Get started</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
```

