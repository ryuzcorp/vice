# tabs

> Layered sections of content, one shown at a time.

**Package:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from `@ui-sdk/core@0.1.0-beta.25`).

**Import:** `import { Tabs } from "@ilha/ui-sdk/tabs";`

Import any other part you render by name from the same module.

**Pairs with:** `coatx/tabs` — `tabs()`, `tabsList()`, `tabsTab()`, `tabsPanel()`.

Style every part with a static recipe class (`class={switchRoot()}`): recipes follow the part's data-* attributes, so server and client HTML match. Never pass state into a recipe on a ui-sdk part. Parts also take `children` and the matching DOM events (`onclick`, …).

## Parts

- `Tabs` (root) — Layered sections of content, one shown at a time.
- `TabsIndicator` — Marks the selected tab.
- `TabsList` — The row of tabs, a tablist with one tab stop and arrow keys between its tabs.
- `TabsPanel` — The content of the tab with the same `value`, shown while that tab is selected.
- `TabsTab` — A tab.
- `TabsTabIcon` — An icon inside a tab.

## Options (`Tabs`)

- `value?`: `A | null | undefined`
- `defaultValue?`: `A | null | undefined`
- `onValueChange?`: `((value: A | null, details: { reason: "find-in-page"; event?: Event | undefined; source: ChangeSource; cancel: () => v …`
- `orientation?`: `TabsOrientation | undefined`
- `activation?`: `"automatic" | "manual" | undefined`
- `loop?`: `boolean | undefined`
- `hiddenUntilFound?`: `boolean | undefined`
- `controller?`: `TabsController`
- `id?`: `string | number | boolean | null | undefined`
- `title?`: `string | number | boolean | null | undefined`
- `lang?`: `string | number | boolean | null | undefined`
- `dir?`: `string | number | boolean | null | undefined`
- `hidden?`: `string | number | boolean | null | undefined`
- `tabindex?`: `string | number | null | undefined`
- `role?`: `string | number | boolean | null | undefined`
- `slot?`: `string | number | boolean | null | undefined`
- `part?`: `string | number | boolean | null | undefined`
- `accesskey?`: `string | number | boolean | null | undefined`
- `contenteditable?`: `string | number | boolean | null | undefined`
- `draggable?`: `string | number | boolean | null | undefined`
- `spellcheck?`: `string | number | boolean | null | undefined`
- `translate?`: `string | number | boolean | null | undefined`
- `inert?`: `string | number | boolean | null | undefined`
- `popover?`: `string | number | boolean | null | undefined`
- `autofocus?`: `string | number | boolean | null | undefined`

## State (`TabsState`)

What `class`/`children` functions receive, and what `data-*` attributes reflect.

- `value`: `T | null` — The selected tab's value.
- `orientation`: `TabsOrientation` — The tabs' `orientation` option, or `"horizontal"` when it's unset or invalid.
- `direction`: `Direction` — Which way the last selection moved.

## Example

```tsx
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ilha/ui-sdk/tabs";
import { tabs, tabsList, tabsPanel, tabsTab } from "coatx/tabs";

export function DemoTabs() {
  return (
    <Tabs defaultValue="a" class={tabs()}>
      <TabsList class={tabsList()}>
        <TabsTab value="a" class={tabsTab()}>One</TabsTab>
        <TabsTab value="b" class={tabsTab()}>Two</TabsTab>
      </TabsList>
      <TabsPanel value="a" class={tabsPanel()}>First panel.</TabsPanel>
      <TabsPanel value="b" class={tabsPanel()}>Second panel.</TabsPanel>
    </Tabs>
  );
}
```

