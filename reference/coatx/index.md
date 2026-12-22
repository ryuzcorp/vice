# coatx

> Surfaces and controls for VICE apps: shadcn-style recipes that return class
> strings. No components, no runtime — pair them with `@ilha/ui-sdk` parts.

**Package:** `0.1.0-beta.5`. In the app template. Import one module per file:

`import { button } from "coatx/button";`

Import `"coatx/styles.css"` once; layout tokens come from `"coatx/tokens.stylex"`.

## Picking recipes vs widgets

- Ilha renders components and state. `@ilha/ui-sdk` adds interactive
  behavior (switches, dialogs, menus, selects, tabs). coatx styles the parts
  they render — a ui-sdk part with a coatx recipe class.
- Native controls need no widget: `<button class={button()}>`,
  `<input class={input()}>` are fine.
- Never reach for React, Tailwind, or another UI kit; never hardcode colors.

## Modules

- `accordion` — Expandable disclosure stack covering both Accordion and Collapsible patterns. (`accordion`, `accordionItem`, `accordionHeader`, +2 more)
- `alert` — Callout banner with semantic color variants. (`alert`, `alertTitle`, `alertDescription`)
- `aspect-ratio` — Fixed-ratio media frame recipes for images, video, and embeds. (`aspectRatio`, `aspectRatioContent`)
- `avatar` — Circular user avatar frame with image and fallback initials slots. (`avatar`, `avatarImage`, `avatarFallback`)
- `badge` — Compact pill label in seven variants. (`badge`)
- `breadcrumb` — Hierarchical trail with links, current page label, separators, and ellipsis. (`breadcrumb`, `breadcrumbList`, `breadcrumbItem`, +4 more)
- `button` — Accessible action button recipes with six variants and seven sizes. (`button`)
- `button-group` — Segmented horizontal or vertical button groups with dividers and text addons. (`buttonGroup`, `buttonGroupSeparator`, `buttonGroupText`)
- `calendar` — Month-grid calendar recipes supporting selection, today rings, outside days,… (`calendar`, `calendarHeader`, `calendarHeading`, +7 more)
- `card` — Structured surface container with header, title, description, action,… (`card`, `cardHeader`, `cardTitle`, +4 more)
- `carousel` — Touch-friendly scroll-snap carousel recipes with navigation controls and… (`carousel`, `carouselViewport`, `carouselContent`, +5 more)
- `chart` — Chart container, tooltip, indicator, and legend recipes wired to semantic… (`chartContainer`, `chartTooltip`, `chartTooltipLabel`, +5 more)
- `checkbox` — Checkbox control, checkmark indicator, and horizontal/vertical group recipes. (`checkbox`, `checkboxIndicator`, `checkboxGroup`)
- `collapsible` — Disclosure trigger, panel, and chevron recipes for @ilha/ui-sdk/collapsible… (`collapsible`, `collapsibleTrigger`, `collapsibleContent`, +1 more)
- `combobox` — Searchable autocomplete and multi-select chips recipes for combobox pickers. (`combobox`, `comboboxChips`, `comboboxChip`, +8 more)
- `command` — Searchable command palette and combobox surface with groups, items, and… (`command`, `commandDialogContent`, `commandDialogRoot`, +9 more)
- `dialog` — Centered modal dialog and alert dialog backdrop, panel, header, footer, and… (`dialogBackdrop`, `dialogContent`, `dialogHeader`, +4 more)
- `drawer` — Mobile-native bottom, top, left, and right drawer recipes with drag handle… (`drawerBackdrop`, `drawerContent`, `drawerHandle`, +4 more)
- `empty` — Dashed zero-data and empty-state recipes with icon media slot and… (`empty`, `emptyHeader`, `emptyMedia`, +3 more)
- `field` — Vertical form field stack with label, helper description, and validation… (`field`, `fieldLabel`, `fieldDescription`, +1 more)
- `hover-card` — Floating rich preview surface opening on pointer hover or keyboard focus rest. (`hoverCardContent`)
- `input` — Single-line text input, grouped container, and prefix/suffix addons. (`input`, `inputGroup`, `inputAddon`)
- `input-otp` — Accessible one-time passcode slot recipes pairing with @ilha/ui-sdk/otp-input. (`inputOtp`, `inputOtpGroup`, `inputOtpSlot`, +2 more)
- `item` — Flexible list, media, and action row recipes with outline and muted surface… (`item`, `itemGroup`, `itemMedia`, +5 more)
- `kbd` — Monospace keyboard keycap badge and inline keycap group. (`kbd`, `kbdGroup`)
- `label` — Form control label with disabled and invalid state styling. (`label`)
- `menu` — Dropdown menu, context menu, submenu, and horizontal menubar recipes. (`menuContent`, `menuItem`, `menuCheckboxItem`, +7 more)
- `native-select` — Styled native HTML select element with coarse-pointer sizing and custom… (`nativeSelect`, `nativeSelectWrapper`, `nativeSelectIcon`)
- `navigation-menu` — Horizontal site navigation menu recipes with animated dropdown panels and… (`navigationMenu`, `navigationMenuList`, `navigationMenuItem`, +5 more)
- `pagination` — Page navigation bar with active page styling and ellipsis slot. (`pagination`, `paginationContent`, `paginationItem`, +2 more)
- `popover` — Floating popover card with directional arrow, title, and description slots. (`popoverContent`, `popoverArrow`, `popoverTitle`, +1 more)
- `progress` — Progress bar track, animated indicator, label, and tabular value recipes. (`progress`, `progressTrack`, `progressIndicator`, +2 more)
- `radio` — Circular radio button, animated dot indicator, and group container. (`radioGroup`, `radio`, `radioIndicator`)
- `resizable` — Horizontal and vertical split-panel recipes with draggable handles pairing… (`resizablePanelGroup`, `resizablePanel`, `resizableHandle`, +1 more)
- `scroll-area` — Scrollable viewport with custom vertical and horizontal scrollbar rails. (`scrollArea`, `scrollAreaViewport`, `scrollAreaScrollbar`, +2 more)
- `segmented-control` — Compact mutually-exclusive segmented bar with elevated active item. (`segmentedControl`, `segmentedControlItem`, `segmentedControlIndicator`)
- `select` — Trigger button, floating listbox content, option items, groups, labels, and… (`selectTrigger`, `selectContent`, `selectItem`, +4 more)
- `separator` — Hairline horizontal or vertical divider. (`separator`)
- `sheet` — Edge-anchored modal sheet panel supporting top, right, bottom, and left sides. (`sheetBackdrop`, `sheetContent`, `sheetHeader`, +4 more)
- `sidebar` — Collapsible application sidebar shell with header, groups, nested sub-menus,… (`sidebarProvider`, `sidebar`, `sidebarHeader`, +13 more)
- `skeleton` — Pulsing loading placeholder powered by StyleX keyframes. (`skeleton`)
- `slider` — Horizontal and vertical range slider track, filled range, and draggable thumb. (`slider`, `sliderTrack`, `sliderRange`, +1 more)
- `spinner` — Accessible CSS loading spinner recipes honoring prefers-reduced-motion. (`spinner`)
- `switch` — Sliding pill toggle switch track and animated thumb. (`switchRoot`, `switchThumb`)
- `table` — Responsive semantic table with hoverable and selectable rows. (`tableContainer`, `table`, `tableHeader`, +6 more)
- `tabs` — Pill-style and underline-style tabbed navigation lists, tabs, and panels. (`tabs`, `tabsList`, `tabsTab`, +1 more)
- `textarea` — Multi-line text input styled with matching focus ring and invalid states. (`textarea`)
- `toast` — Live stacked toast notifications with auto-dismiss, hover-to-pause, swipe… (`toastRegion`, `toast`, `toastTitle`, +3 more)
- `toggle` — Two-state pressed toggle button and horizontal/vertical toggle group. (`toggle`, `toggleGroup`)
- `tooltip` — High-contrast floating tooltip bubble and diamond pointer arrow. (`tooltipContent`, `tooltipArrow`)
- `typography` — Opt-in prose and heading recipes with zero global element resets. (`h1`, `h2`, `h3`, +9 more)
