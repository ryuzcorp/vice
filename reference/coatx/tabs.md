# tabs

> Pill-style and underline-style tabbed navigation lists, tabs, and panels.

**Package:** `coatx@0.1.0-beta.5`. Import `coatx/styles.css` once in the app shell.

**Import:** `import { tabs, tabsList, tabsTab, tabsPanel } from "coatx/tabs";`

## Recipes

- `tabsStyles` — Compiled StyleX style map
- `tabs()` — Tabs root container
- `tabsList()` — Tab bar container (default or line)
- `tabsTab()` — Individual tab button
- `tabsPanel()` — Tab panel body

## Options (`tabs`)

- `orientation?`: `"horizontal" | "vertical" | undefined` (default `"horizontal"`)

## Options (`tabsList`)

- `variant?`: `"default" | "line" | undefined` (default `"default"`)

## Options (`tabsTab`)

- `selected?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `disabled?`: `boolean | undefined` (default `false`) — Set automatically from data-* on ui-sdk parts.
- `variant?`: `"default" | "line" | undefined` (default `"default"`)

## Example

```tsx
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ilha/ui-sdk/tabs";
import { tabs, tabsList, tabsPanel, tabsTab } from "coatx/tabs";

export const SettingsTabs = () => (
  <Tabs defaultValue="general" class={tabs()}>
    <TabsList class={tabsList({ variant: "line" })}>
      <TabsTab value="general" class={tabsTab({ variant: "line" })}>
        General
      </TabsTab>
    </TabsList>
    <TabsPanel value="general" class={tabsPanel()}>
      General settings
    </TabsPanel>
  </Tabs>
);
```


Also exported: `tabsStyles` — compiled StyleX maps for direct composition.
