# ui-sdk

> Interactive widgets for VICE apps: headless Ilha parts with behavior from
> `@ui-sdk/core`. Style every part with a coatx recipe class.

**Packages:** `@ilha/ui-sdk@0.1.0-beta.3` (behavior types from
`@ui-sdk/core@0.1.0-beta.25`). In the app template. Import one module per file:

`import { Switch, SwitchThumb } from "@ilha/ui-sdk/switch";`

Style every part with a static recipe class (`class={switchRoot()}`); recipes
follow the part's data-* attributes. Roots also take `debug` (dev-only state logging).

## Picking widgets vs recipes

- Ilha renders components and state. `@ilha/ui-sdk` adds the interactive
  behavior (switches, checkboxes, dialogs, menus, selects, tabs); coatx
  recipes style the surfaces and controls the parts render into.
- A native `<button class={button()}>` or `<input class={input()}>` is
  fine where no behavior is needed.
- Never reach for React, Tailwind, or another UI kit; never hardcode colors.

## Widgets

- `accordion` — A stack of items that each open a section of content. (`Accordion`)
- `alert-dialog` — A modal dialog that interrupts the user with something important and waits for an… (`AlertDialog`)
- `autocomplete` — A text field that suggests as you type. (`Autocomplete`)
- `avatar` — The root: a box for the image and its fallback. (`Avatar`)
- `button` — A button, or a link or any element that acts as one through `render`. (`Button`)
- `calendar` — Months of days with one tab stop. (`Calendar`)
- `carousel` — A region of slides that scroll a page at a time. (`Carousel`)
- `checkbox` — The control and the hidden native input that takes part in the form. (`Checkbox`, `CheckboxGroup`)
- `collapsible` — A panel of content that a button shows and hides. (`Collapsible`)
- `color-picker` — The root: a group around the picker's parts, and the hidden input the form submits. (`ColorPicker`)
- `combobox` — A text input that filters a list as you type. (`Combobox`)
- `command` — A search field over an always-open list of commands. (`Command`)
- `date-input` — The root: a group of segments the locale orders, like month, day and year, and the… (`DateInput`)
- `date-picker` — The root, and the hidden inputs that submit ISO dates. (`DatePicker`)
- `dialog` — A window over the page that asks for the user's attention. (`Dialog`)
- `drawer` — A dialog presented as a sheet that slides in from an edge. (`Drawer`)
- `field` — Ties a form control to its label, description and error messages. (`Field`, `FieldSet`)
- `file-input` — The root: it holds the files, and renders the hidden file input that opens the picker… (`FileInput`)
- `hover-card` — A preview of what a link points to, shown when the pointer rests on the link or… (`HoverCard`)
- `image-cropper` — The root: a group around the image and its controls, busy until the image loads. (`ImageCropper`)
- `input` — A native <input>, wired to the Field it's in. (`Input`)
- `label` — A native <label> that names any control, by `for` or by wrapping it. (`Label`)
- `listbox` — An always-visible list to choose one option from, or several. (`Listbox`)
- `menu` — A list of actions and options, opened from a button or a right-click. (`Menu`)
- `menubar` — A row of menus, like a desktop app's: one tab stop, arrow keys between the triggers and… (`Menubar`)
- `meter` — The root, which is the meter. (`Meter`)
- `navigation-menu` — A <nav> landmark. (`NavigationMenu`)
- `number-input` — The root, and the hidden input that submits the number as is. (`NumberInput`)
- `otp-input` — The root: the slots, and the one real input over them. (`OTPInput`)
- `pagination` — A navigation landmark around the page links. (`Pagination`)
- `password-input` — Holds the field and its toggle. (`PasswordInput`)
- `popover` — Rich content in a floating panel, opened from a button. (`Popover`)
- `progress` — The root, which is the progressbar. (`Progress`)
- `radio` — Radios that share one value, with one tab stop and arrow keys between them. (`RadioGroup`, `Radio`)
- `rating` — The score, as stars. (`Rating`)
- `resizable` — Panels separated by draggable handles, laid out in a row or a column. (`Resizable`)
- `scroll-area` — A viewport with its own scrollbars, which stay still while the content scrolls under them. (`ScrollArea`)
- `segmented-control` — One value picked from segments in a row. (`SegmentedControl`)
- `select` — A value picked from a list. (`Select`)
- `separator` — A line between groups of content, announced as a separator unless it's `decorative`. (`Separator`)
- `slider` — One value, or a range of two, picked by dragging thumbs. (`Slider`)
- `switch` — A control that turns a setting on or off, with the hidden native input that takes part… (`Switch`)
- `tabs` — Layered sections of content, one shown at a time. (`Tabs`)
- `textarea` — A multi-line text field that grows with its content when `autoResize`. (`Textarea`)
- `time-input` — A time of day typed segment by segment, submitted as an ISO string under `name`. (`TimeInput`)
- `timeline` — Events in order, each with a marker on the line through them. (`Timeline`)
- `toast` — The stack of toasts, with one live region for all of them. (`ToastRegion`)
- `toggle` — A button that stays pressed. (`Toggle`, `ToggleGroup`)
- `token-input` — Text with tokens in it, like an email's recipients. (`TokenInput`)
- `toolbar` — Buttons, links and inputs in a row, with one tab stop and arrow keys between them. (`Toolbar`)
- `tooltip` — A hint that follows its trigger's shortcut: hover or focus the trigger and it appears. (`Tooltip`)
- `tree` — Items in a hierarchy, expanded and checked from the data or by hand. (`Tree`)
- `trigger-menu` — A menu that opens while typing a trigger, like `@` for mentions. (`TriggerMenu`)
- `waterfall` — Spans in rows, like a trace's waterfall. (`Waterfall`)
