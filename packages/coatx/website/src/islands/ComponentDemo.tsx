import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ilha/ui-sdk/accordion";
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@ilha/ui-sdk/alert-dialog";
import { Avatar, AvatarFallback } from "@ilha/ui-sdk/avatar";
import { Button } from "@ilha/ui-sdk/button";
import { Checkbox, CheckboxIndicator } from "@ilha/ui-sdk/checkbox";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
} from "@ilha/ui-sdk/command";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ilha/ui-sdk/dialog";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@ilha/ui-sdk/drawer";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ilha/ui-sdk/hover-card";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuContextTrigger,
  MenuItem,
  MenuItemIndicator,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@ilha/ui-sdk/menu";
import { Menubar } from "@ilha/ui-sdk/menubar";
import {
  Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationList,
} from "@ilha/ui-sdk/pagination";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@ilha/ui-sdk/popover";
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@ilha/ui-sdk/progress";
import { Radio, RadioGroup, RadioIndicator } from "@ilha/ui-sdk/radio";
import {
  ScrollArea,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@ilha/ui-sdk/scroll-area";
import { SegmentedControl, SegmentedControlItem } from "@ilha/ui-sdk/segmented-control";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectList,
  SelectTrigger,
  SelectValue,
} from "@ilha/ui-sdk/select";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@ilha/ui-sdk/slider";
import { Switch, SwitchThumb } from "@ilha/ui-sdk/switch";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ilha/ui-sdk/tabs";
import {
  createToaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from "@ilha/ui-sdk/toast";
import { Toggle, ToggleGroup } from "@ilha/ui-sdk/toggle";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ilha/ui-sdk/tooltip";
import {
  accordion,
  accordionContent,
  accordionHeader,
  accordionItem,
  accordionTrigger,
} from "coatx/accordion";
import { alert, alertDescription, alertTitle } from "coatx/alert";
import { avatar, avatarFallback } from "coatx/avatar";
import { badge } from "coatx/badge";
import {
  breadcrumb,
  breadcrumbEllipsis,
  breadcrumbItem,
  breadcrumbLink,
  breadcrumbList,
  breadcrumbPage,
  breadcrumbSeparator,
} from "coatx/breadcrumb";
import { button } from "coatx/button";
import {
  card,
  cardAction,
  cardContent,
  cardDescription,
  cardFooter,
  cardHeader,
  cardTitle,
} from "coatx/card";
import { checkbox, checkboxIndicator } from "coatx/checkbox";
import {
  command,
  commandEmpty,
  commandGroup,
  commandGroupHeading,
  commandInput,
  commandInputWrapper,
  commandItem,
  commandList,
  commandShortcut,
} from "coatx/command";
import {
  dialogBackdrop,
  dialogClose,
  dialogContent,
  dialogDescription,
  dialogFooter,
  dialogHeader,
  dialogTitle,
} from "coatx/dialog";
import { field, fieldDescription, fieldError, fieldLabel } from "coatx/field";
import { hoverCardContent } from "coatx/hover-card";
import { input, inputAddon, inputGroup } from "coatx/input";
import { kbd, kbdGroup } from "coatx/kbd";
import { label } from "coatx/label";
import {
  menubar,
  menubarTrigger,
  menuCheckboxItem,
  menuContent,
  menuItem,
  menuSeparator,
  menuShortcut,
  menuSubTrigger,
} from "coatx/menu";
import {
  pagination,
  paginationContent,
  paginationEllipsis,
  paginationItem,
  paginationLink,
} from "coatx/pagination";
import { popoverContent, popoverDescription, popoverTitle } from "coatx/popover";
import {
  progress,
  progressIndicator,
  progressLabel,
  progressTrack,
  progressValue,
} from "coatx/progress";
import { radio, radioGroup, radioIndicator } from "coatx/radio";
import {
  scrollArea,
  scrollAreaScrollbar,
  scrollAreaThumb,
  scrollAreaViewport,
} from "coatx/scroll-area";
import { segmentedControl, segmentedControlItem } from "coatx/segmented-control";
import { selectContent, selectItem, selectTrigger, selectValue } from "coatx/select";
import { separator } from "coatx/separator";
import {
  sheetBackdrop,
  sheetClose,
  sheetContent,
  sheetDescription,
  sheetFooter,
  sheetHeader,
  sheetTitle,
  type SheetSide,
} from "coatx/sheet";
import { skeleton } from "coatx/skeleton";
import { slider, sliderRange, sliderThumb, sliderTrack } from "coatx/slider";
import { spinner } from "coatx/spinner";
import { switchRoot, switchThumb } from "coatx/switch";
import {
  table,
  tableBody,
  tableCaption,
  tableCell,
  tableContainer,
  tableHead,
  tableHeader,
  tableRow,
} from "coatx/table";
import { tabs, tabsList, tabsPanel, tabsTab } from "coatx/tabs";
import { textarea } from "coatx/textarea";
import { theme, themeStyle, type ColorTokenOverrides, type ThemeMode } from "coatx/themes.stylex";
import {
  toast,
  toastAction,
  toastClose,
  toastDescription,
  toastRegion,
  toastTitle,
} from "coatx/toast";
import { toggle, toggleGroup } from "coatx/toggle";
import { tooltipContent } from "coatx/tooltip";
import { atom, watch } from "ilha";
import type { JSX } from "ilha/jsx-runtime";

import {
  AspectRatioDemo,
  ButtonGroupDemo,
  CalendarDemo,
  CarouselDemo,
  ChartDemo,
  CollapsibleDemo,
  ComboboxDemo,
  DatePickerDemo,
  DrawerDemo,
  EmptyDemo,
  InputOtpDemo,
  ItemDemo,
  NativeSelectDemo,
  NavigationMenuDemo,
  ResizableDemo,
  SidebarDemo,
  SpinnerDemo,
  TypographyDemo,
} from "./ExpandedDemos";

export type DemoName =
  | "accordion"
  | "alert"
  | "aspect-ratio"
  | "avatar"
  | "badge"
  | "breadcrumb"
  | "button"
  | "button-group"
  | "calendar"
  | "card"
  | "carousel"
  | "chart"
  | "checkbox"
  | "collapsible"
  | "combobox"
  | "command"
  | "date-picker"
  | "dialog"
  | "drawer"
  | "empty"
  | "field"
  | "hero"
  | "hover-card"
  | "input"
  | "input-otp"
  | "item"
  | "kbd"
  | "label"
  | "menu"
  | "native-select"
  | "navigation-menu"
  | "pagination"
  | "popover"
  | "progress"
  | "radio"
  | "resizable"
  | "scroll-area"
  | "segmented-control"
  | "select"
  | "separator"
  | "sheet"
  | "sidebar"
  | "skeleton"
  | "slider"
  | "spinner"
  | "switch"
  | "table"
  | "tabs"
  | "textarea"
  | "theming"
  | "toast"
  | "toggle"
  | "tooltip"
  | "typography";

interface AccentPreset {
  id: string;
  label: string;
  swatch: string;
  light?: ColorTokenOverrides;
  dark?: ColorTokenOverrides;
}

const ACCENTS: AccentPreset[] = [
  { id: "neutral", label: "Neutral", swatch: "oklch(0.205 0 0)" },
  {
    id: "blue",
    label: "Blue",
    swatch: "oklch(0.58 0.22 258)",
    light: {
      primary: "oklch(0.55 0.22 258)",
      primaryForeground: "oklch(0.985 0 0)",
      ring: "oklch(0.62 0.2 258)",
    },
    dark: {
      primary: "oklch(0.66 0.2 255)",
      primaryForeground: "oklch(0.985 0 0)",
      ring: "oklch(0.66 0.2 255)",
    },
  },
  {
    id: "violet",
    label: "Violet",
    swatch: "oklch(0.57 0.24 292)",
    light: {
      primary: "oklch(0.54 0.24 292)",
      primaryForeground: "oklch(0.985 0 0)",
      ring: "oklch(0.6 0.22 292)",
    },
    dark: {
      primary: "oklch(0.68 0.21 292)",
      primaryForeground: "oklch(0.985 0 0)",
      ring: "oklch(0.68 0.21 292)",
    },
  },
  {
    id: "emerald",
    label: "Emerald",
    swatch: "oklch(0.59 0.16 155)",
    light: {
      primary: "oklch(0.54 0.16 155)",
      primaryForeground: "oklch(0.985 0 0)",
      ring: "oklch(0.6 0.15 155)",
    },
    dark: {
      primary: "oklch(0.69 0.16 155)",
      primaryForeground: "oklch(0.145 0 0)",
      ring: "oklch(0.69 0.16 155)",
    },
  },
  {
    id: "orange",
    label: "Orange",
    swatch: "oklch(0.65 0.2 42)",
    light: {
      primary: "oklch(0.62 0.2 42)",
      primaryForeground: "oklch(0.985 0 0)",
      ring: "oklch(0.66 0.19 42)",
    },
    dark: {
      primary: "oklch(0.71 0.18 44)",
      primaryForeground: "oklch(0.145 0 0)",
      ring: "oklch(0.71 0.18 44)",
    },
  },
];

function HeroDemo() {
  const plan = atom("studio");
  const notifications = atom(true);

  return (
    <div style="width:100%;max-width:440px">
      <div class={card()}>
        <div class={cardHeader()}>
          <h3 class={cardTitle()}>Workspace Preferences</h3>
          <p class={cardDescription()}>
            Styled with coatx recipes over @ilha/ui-sdk headless primitives.
          </p>
          <div class={cardAction()}>
            <span class={badge({ variant: "secondary" })}>v0.1</span>
          </div>
        </div>
        <div class={cardContent()} style="display:flex;flex-direction:column;gap:14px">
          <div class={field()}>
            <label class={fieldLabel()} for="hero-name">
              Project name
            </label>
            <input id="hero-name" defaultValue="coatx-app" class={input({ size: "sm" })} />
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
            <span style="font-size:0.875rem;font-weight:500">Tier</span>
            <SegmentedControl
              aria-label="Tier"
              value={plan()}
              onValueChange={(v) => v && plan.set(v)}
              class={segmentedControl()}
            >
              <SegmentedControlItem
                value="hobby"
                class={(s) => segmentedControlItem({ checked: s.checked, size: "sm" })}
              >
                Hobby
              </SegmentedControlItem>
              <SegmentedControlItem
                value="studio"
                class={(s) => segmentedControlItem({ checked: s.checked, size: "sm" })}
              >
                Studio
              </SegmentedControlItem>
            </SegmentedControl>
          </div>
          <label style="display:flex;align-items:center;justify-content:space-between;cursor:pointer">
            <span style="font-size:0.875rem">Release notifications</span>
            <Switch
              checked={notifications()}
              onCheckedChange={(v) => notifications.set(v)}
              class={(s) => switchRoot({ checked: s.checked })}
            >
              <SwitchThumb class={(s) => switchThumb({ checked: s.checked })} />
            </Switch>
          </label>
        </div>
        <div class={cardFooter()} style="justify-content:flex-end;gap:8px">
          <Button class={button({ size: "sm", variant: "outline" })}>Cancel</Button>
          <Button class={button({ size: "sm", variant: "default" })}>Save changes</Button>
        </div>
      </div>
    </div>
  );
}

function ButtonDemo() {
  const count = atom(0);

  return (
    <div style="display:flex;flex-direction:column;gap:12px;align-items:center">
      <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
        <Button class={button({ variant: "default" })} onclick={() => count.update((n) => n + 1)}>
          Default {count() > 0 ? `(${count()})` : ""}
        </Button>
        <Button class={button({ variant: "secondary" })}>Secondary</Button>
        <Button class={button({ variant: "outline" })}>Outline</Button>
        <Button class={button({ variant: "ghost" })}>Ghost</Button>
        <Button class={button({ variant: "destructive" })}>Destructive</Button>
        <Button class={button({ variant: "link" })}>Link</Button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center">
        <Button class={button({ size: "xs", variant: "outline" })}>XS</Button>
        <Button class={button({ size: "sm", variant: "outline" })}>Small</Button>
        <Button class={button({ size: "default", variant: "outline" })}>Default</Button>
        <Button class={button({ size: "lg", variant: "outline" })}>Large</Button>
        <Button class={button({ disabled: true, variant: "default" })} disabled>
          Disabled
        </Button>
      </div>
    </div>
  );
}

function InputDemo() {
  return (
    <div style="display:flex;flex-direction:column;gap:10px;width:100%;max-width:340px">
      <input type="email" placeholder="you@ilha.build" class={input()} />
      <div class={inputGroup()}>
        <span class={inputAddon()}>https://</span>
        <input type="text" defaultValue="ilha.build" class={input({ size: "sm" })} />
      </div>
      <input
        type="text"
        defaultValue="invalid-value"
        aria-invalid="true"
        class={input({ invalid: true })}
      />
    </div>
  );
}

function TextareaDemo() {
  return (
    <div style="width:100%;max-width:360px">
      <textarea
        rows={3}
        placeholder="Describe your component tokens or layout..."
        class={textarea()}
      />
    </div>
  );
}

function LabelDemo() {
  return (
    <div style="display:flex;flex-direction:column;gap:8px;width:100%;max-width:300px">
      <label class={label()} for="demo-label-input">
        Display name
      </label>
      <input id="demo-label-input" placeholder="Ada Lovelace" class={input({ size: "sm" })} />
    </div>
  );
}

function FieldDemo() {
  const email = atom("hello@coatx.dev");
  const invalid = !email().includes("@");

  return (
    <div style="width:100%;max-width:340px">
      <div class={field()}>
        <label class={fieldLabel()} for="demo-field-email">
          Email address
        </label>
        <input
          id="demo-field-email"
          value={email()}
          oninput={(e) => email.set(e.currentTarget.value)}
          class={input({ invalid })}
        />
        {invalid ? (
          <p class={fieldError()}>Enter a valid email containing @.</p>
        ) : (
          <p class={fieldDescription()}>Clear the @ symbol to preview the invalid field state.</p>
        )}
      </div>
    </div>
  );
}

function CheckboxDemo() {
  const checked = atom(true);

  return (
    <label style="display:inline-flex;align-items:center;gap:10px;cursor:pointer;font-size:0.875rem">
      <Checkbox
        checked={checked()}
        onCheckedChange={(v) => checked.set(v === true)}
        class={(s) => checkbox({ checked: s.checked, indeterminate: s.indeterminate })}
      >
        <CheckboxIndicator keepMounted class={(s) => checkboxIndicator({ checked: s.checked })}>
          ✓
        </CheckboxIndicator>
      </Checkbox>
      Enable scoped oklch tokens ({checked() ? "on" : "off"})
    </label>
  );
}

function SwitchDemo() {
  const on = atom(true);

  return (
    <div style="display:flex;align-items:center;gap:20px">
      <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:0.875rem">
        <Switch
          checked={on()}
          onCheckedChange={(v) => on.set(v)}
          class={(s) => switchRoot({ checked: s.checked })}
        >
          <SwitchThumb class={(s) => switchThumb({ checked: s.checked })} />
        </Switch>
        Default
      </label>
      <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:0.875rem">
        <Switch
          checked={on()}
          onCheckedChange={(v) => on.set(v)}
          class={(s) => switchRoot({ checked: s.checked, size: "sm" })}
        >
          <SwitchThumb class={(s) => switchThumb({ checked: s.checked, size: "sm" })} />
        </Switch>
        Small
      </label>
    </div>
  );
}

function RadioDemo() {
  const mode = atom("css");

  return (
    <RadioGroup
      aria-label="Distribution mode"
      value={mode()}
      onValueChange={(v) => v && mode.set(v)}
      class={radioGroup()}
    >
      {[
        { id: "css", label: "Zero-compiler CSS (coatx/styles.css)" },
        { id: "stylex", label: "Compiled StyleX composition" },
      ].map((opt) => (
        <label
          key={opt.id}
          style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:0.875rem"
        >
          <Radio value={opt.id} class={(s) => radio({ checked: s.checked })}>
            <RadioIndicator keepMounted class={(s) => radioIndicator({ checked: s.checked })} />
          </Radio>
          {opt.label}
        </label>
      ))}
    </RadioGroup>
  );
}

function SelectDemo() {
  return (
    <Select defaultValue="vega">
      <SelectTrigger aria-label="Preset" class={selectTrigger()}>
        <SelectValue class={selectValue()} />
      </SelectTrigger>
      <SelectContent class={selectContent()}>
        <SelectList>
          {[
            { id: "vega", label: "Neutral / Vega" },
            { id: "slate", label: "Slate" },
            { id: "zinc", label: "Zinc" },
          ].map((item) => (
            <SelectItem
              key={item.id}
              value={item.id}
              class={(s) => selectItem({ highlighted: s.highlighted, selected: s.selected }).class}
            >
              {item.label}
            </SelectItem>
          ))}
        </SelectList>
      </SelectContent>
    </Select>
  );
}

function SliderDemo() {
  const val = atom(62);

  return (
    <div style="display:flex;flex-direction:column;gap:8px;width:100%;max-width:300px">
      <div style="display:flex;justify-content:space-between;font-size:0.8125rem">
        <span>Opacity</span>
        <span>{val()}%</span>
      </div>
      <Slider value={val()} onValueChange={(v) => val.set(v as number)} class={slider()}>
        <SliderControl style="width:100%;padding:6px 0;cursor:pointer">
          <SliderTrack class={sliderTrack()}>
            <SliderIndicator class={sliderRange()} />
            <SliderThumb aria-label="Opacity" class={sliderThumb()} />
          </SliderTrack>
        </SliderControl>
      </Slider>
    </div>
  );
}

function ToggleDemo() {
  const active = atom<string[]>(["bold"]);

  return (
    <ToggleGroup
      multiple
      aria-label="Formatting"
      value={active()}
      onValueChange={(v) => active.set(v)}
      class={toggleGroup()}
    >
      {["bold", "italic", "underline"].map((mark) => (
        <Toggle
          key={mark}
          value={mark}
          class={(s) => toggle({ pressed: s.pressed, variant: "outline" })}
        >
          {mark[0]?.toUpperCase()}
          {mark.slice(1)}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}

function SegmentedControlDemo() {
  const view = atom("grid");

  return (
    <SegmentedControl
      aria-label="Layout view"
      value={view()}
      onValueChange={(v) => v && view.set(v)}
      class={segmentedControl()}
    >
      {["list", "grid", "board"].map((opt) => (
        <SegmentedControlItem
          key={opt}
          value={opt}
          class={(s) => segmentedControlItem({ checked: s.checked })}
        >
          {opt[0]?.toUpperCase()}
          {opt.slice(1)}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  );
}

function CardDemo() {
  return (
    <div style="width:100%;max-width:360px">
      <div class={card()}>
        <div class={cardHeader()}>
          <h3 class={cardTitle()}>Deploy preview</h3>
          <p class={cardDescription()}>Ship atomic CSS without bundling a compiler plugin.</p>
        </div>
        <div class={cardContent()}>
          <p style="margin:0;font-size:0.875rem">
            dist/styles.css is 38.6 kB uncompressed across all 51 modules.
          </p>
        </div>
        <div class={cardFooter()} style="justify-content:flex-end;gap:8px">
          <Button class={button({ size: "sm", variant: "ghost" })}>Inspect</Button>
          <Button class={button({ size: "sm" })}>Deploy</Button>
        </div>
      </div>
    </div>
  );
}

function BadgeDemo() {
  return (
    <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
      <span class={badge()}>Default</span>
      <span class={badge({ variant: "secondary" })}>Secondary</span>
      <span class={badge({ variant: "outline" })}>Outline</span>
      <span class={badge({ variant: "destructive" })}>Destructive</span>
      <span class={badge({ variant: "success" })}>Stable</span>
      <span class={badge({ variant: "warning" })}>Beta</span>
      <span class={badge({ variant: "info" })}>New</span>
    </div>
  );
}

function SeparatorDemo() {
  return (
    <div style="width:100%;max-width:300px">
      <div style="font-size:0.875rem;font-weight:500">coatx</div>
      <p style="margin:4px 0 12px;font-size:0.8125rem;opacity:0.75">
        shadcn/ui tokens and recipes ported to StyleX.
      </p>
      <div class={separator()} />
      <div style="display:flex;align-items:center;gap:12px;height:20px;margin-top:12px;font-size:0.8125rem">
        <span>Docs</span>
        <div class={separator({ orientation: "vertical" })} />
        <span>Components</span>
        <div class={separator({ orientation: "vertical" })} />
        <span>Sink</span>
      </div>
    </div>
  );
}

function AlertDemo() {
  return (
    <div style="display:flex;flex-direction:column;gap:10px;width:100%;max-width:420px">
      <div class={alert()}>
        <p class={alertTitle()}>Dual-mode build</p>
        <p class={alertDescription()}>
          Import coatx/styles.css for zero-compiler apps or compose StyleX maps directly.
        </p>
      </div>
      <div class={alert({ variant: "destructive" })}>
        <p class={alertTitle()}>Missing stylesheet</p>
        <p class={alertDescription()}>Include coatx/styles.css once at your application root.</p>
      </div>
      <div class={alert({ variant: "success" })}>
        <p class={alertTitle()}>Deployed</p>
        <p class={alertDescription()}>Your tokens are live on the preview URL.</p>
      </div>
      <div class={alert({ variant: "warning" })}>
        <p class={alertTitle()}>Heads up</p>
        <p class={alertDescription()}>This deploy uses cached layer output.</p>
      </div>
      <div class={alert({ variant: "info" })}>
        <p class={alertTitle()}>Did you know</p>
        <p class={alertDescription()}>Token overrides compose with the same shape.</p>
      </div>
    </div>
  );
}

function AvatarDemo() {
  return (
    <div style="display:flex;align-items:center;gap:12px">
      <Avatar class={avatar({ size: "sm" })}>
        <AvatarFallback class={avatarFallback()}>SM</AvatarFallback>
      </Avatar>
      <Avatar class={avatar({ size: "default" })}>
        <AvatarFallback class={avatarFallback()}>CX</AvatarFallback>
      </Avatar>
      <Avatar class={avatar({ size: "lg" })}>
        <AvatarFallback class={avatarFallback()}>LG</AvatarFallback>
      </Avatar>
    </div>
  );
}

function KbdDemo() {
  return (
    <div style="display:flex;align-items:center;gap:16px">
      <span class={kbdGroup()}>
        <kbd class={kbd()}>⌘</kbd>
        <kbd class={kbd()}>K</kbd>
      </span>
      <span class={kbdGroup()}>
        <kbd class={kbd()}>⇧</kbd>
        <kbd class={kbd()}>⌘</kbd>
        <kbd class={kbd()}>P</kbd>
      </span>
      <kbd class={kbd()}>Esc</kbd>
    </div>
  );
}

function ProgressDemo() {
  const pct = atom(68);

  return (
    <div style="display:flex;flex-direction:column;gap:12px;width:100%;max-width:340px">
      <Progress value={pct()} max={100} class={progress()}>
        <div style="display:flex;justify-content:space-between">
          <ProgressLabel class={progressLabel()}>Compiling StyleX</ProgressLabel>
          <ProgressValue class={progressValue()} />
        </div>
        <ProgressTrack class={progressTrack()}>
          <ProgressIndicator class={progressIndicator()} />
        </ProgressTrack>
      </Progress>
      <div style="display:flex;gap:8px">
        <Button
          class={button({ size: "xs", variant: "outline" })}
          onclick={() => pct.update((v) => Math.max(0, v - 15))}
        >
          -15%
        </Button>
        <Button
          class={button({ size: "xs", variant: "outline" })}
          onclick={() => pct.update((v) => Math.min(100, v + 15))}
        >
          +15%
        </Button>
      </div>
    </div>
  );
}

function ScrollAreaDemo() {
  return (
    <ScrollArea
      class={scrollArea()}
      style="height:140px;width:100%;max-width:300px;border:1px solid currentColor;border-radius:8px"
    >
      <ScrollAreaViewport class={scrollAreaViewport()} style="padding:12px">
        {Array.from({ length: 12 }, (_, idx) => (
          <div
            key={idx}
            style="padding:6px 0;font-size:0.875rem;border-bottom:1px solid oklch(0.5 0 0 / 0.15)"
          >
            coatx module #{idx + 1}
          </div>
        ))}
      </ScrollAreaViewport>
      <ScrollAreaScrollbar
        orientation="vertical"
        class={scrollAreaScrollbar({ orientation: "vertical" })}
      >
        <ScrollAreaThumb class={scrollAreaThumb()} />
      </ScrollAreaScrollbar>
    </ScrollArea>
  );
}

function SkeletonDemo() {
  return (
    <div style="display:flex;align-items:center;gap:12px;width:100%;max-width:300px">
      <div class={skeleton()} style="width:40px;height:40px;border-radius:9999px" />
      <div style="display:flex;flex-direction:column;gap:8px;flex:1">
        <div class={skeleton()} style="height:14px;width:75%" />
        <div class={skeleton()} style="height:12px;width:50%" />
      </div>
    </div>
  );
}

function TableDemo() {
  const selected = atom("styles.css");
  const rows = [
    { file: "styles.css", kind: "Atomic CSS", size: "38.6 kB" },
    { file: "tokens.stylex", kind: "VarGroup", size: "2.1 kB" },
    { file: "themes.stylex", kind: "Light / Dark", size: "3.4 kB" },
  ];

  return (
    <div class={tableContainer()} style="max-width:460px">
      <table class={table()}>
        <caption class={tableCaption()}>Click any row to toggle selection.</caption>
        <thead class={tableHeader()}>
          <tr class={tableRow()}>
            <th class={tableHead()}>Export</th>
            <th class={tableHead()}>Kind</th>
            <th class={tableHead()}>Size</th>
          </tr>
        </thead>
        <tbody class={tableBody()}>
          {rows.map((r) => (
            <tr
              key={r.file}
              class={tableRow({ selected: selected() === r.file })}
              style="cursor:pointer"
              onclick={() => selected.set(r.file)}
            >
              <td class={tableCell()}>{r.file}</td>
              <td class={tableCell()}>{r.kind}</td>
              <td class={tableCell()}>{r.size}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DialogDemo() {
  const status = atom("Ready");

  return (
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px">
      <Dialog>
        <DialogTrigger class={button({ variant: "outline" })}>Open dialog</DialogTrigger>
        <DialogBackdrop class={dialogBackdrop()} />
        <DialogContent class={dialogContent({ size: "sm" })}>
          <div class={dialogHeader()}>
            <DialogTitle class={dialogTitle()}>Edit profile</DialogTitle>
            <DialogDescription class={dialogDescription()}>
              Press Escape or click outside to close this modal dialog.
            </DialogDescription>
          </div>
          <div class={dialogFooter()}>
            <DialogClose class={button({ size: "sm", variant: "outline" })}>Cancel</DialogClose>
            <DialogClose class={button({ size: "sm" })} onclick={() => status.set("Profile saved")}>
              Save changes
            </DialogClose>
          </div>
          <DialogClose aria-label="Close" class={dialogClose()}>
            ×
          </DialogClose>
        </DialogContent>
      </Dialog>

      <AlertDialog
        onOpenChange={(open, details) => {
          if (!open && details.reason === "action") {
            status.set("Workspace deleted");
          }
        }}
      >
        <AlertDialogTrigger class={button({ variant: "destructive" })}>
          Alert dialog
        </AlertDialogTrigger>
        <AlertDialogBackdrop class={dialogBackdrop()} />
        <AlertDialogContent class={dialogContent({ size: "sm" })}>
          <div class={dialogHeader()}>
            <AlertDialogTitle class={dialogTitle()}>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription class={dialogDescription()}>
              Alert dialogs require an explicit choice and cannot be dismissed by clicking the
              backdrop.
            </AlertDialogDescription>
          </div>
          <div class={dialogFooter()}>
            <AlertDialogClose class={button({ size: "sm", variant: "outline" })}>
              Cancel
            </AlertDialogClose>
            <AlertDialogClose
              action={() => status.set("Workspace deleted")}
              class={button({ size: "sm", variant: "destructive" })}
            >
              Continue
            </AlertDialogClose>
          </div>
        </AlertDialogContent>
      </AlertDialog>

      <span style="font-size:0.75rem;opacity:0.7">{status()}</span>
    </div>
  );
}

function SheetDemo() {
  const sides: SheetSide[] = ["left", "right", "top", "bottom"];

  return (
    <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
      {sides.map((s) => (
        <Drawer key={s} side={s}>
          <DrawerTrigger class={button({ size: "sm", variant: "outline" })}>Open {s}</DrawerTrigger>
          <DrawerBackdrop class={sheetBackdrop()} />
          <DrawerContent class={sheetContent({ side: s })}>
            <div class={sheetHeader()}>
              <DrawerTitle class={sheetTitle()}>Sheet ({s})</DrawerTitle>
              <DrawerDescription class={sheetDescription()}>
                Real modal sheet via @ilha/ui-sdk/drawer with Escape, focus trap, and backdrop
                dismiss.
              </DrawerDescription>
            </div>
            <div class={sheetFooter()}>
              <DrawerClose class={button({ size: "sm" })}>Done</DrawerClose>
            </div>
            <DrawerClose aria-label="Close" class={sheetClose()}>
              ×
            </DrawerClose>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  );
}

function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger class={button({ variant: "outline" })}>Open popover</PopoverTrigger>
      <PopoverContent class={popoverContent()}>
        <PopoverTitle class={popoverTitle()}>Token scope</PopoverTitle>
        <PopoverDescription class={popoverDescription()}>
          Popovers automatically inherit the active coatx theme variables.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}

function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger class={button({ variant: "outline" })}>Hover or focus me</TooltipTrigger>
      <TooltipContent class={tooltipContent()}>Zero global CSS reset</TooltipContent>
    </Tooltip>
  );
}

function HoverCardDemo() {
  return (
    <HoverCard delay={200}>
      <HoverCardTrigger
        href="#coatx"
        class={button({ size: "sm", variant: "link" })}
        onclick={(e: MouseEvent) => e.preventDefault()}
      >
        Hover or focus @ilhajs/coatx
      </HoverCardTrigger>
      <HoverCardContent sideOffset={8} class={hoverCardContent()}>
        <div style="font-weight:600;margin-bottom:4px">coatx</div>
        <p style="margin:0;font-size:0.8125rem;opacity:0.75">
          Framework-neutral shadcn/ui styling ported to StyleX. Opens on hover or keyboard focus
          rest.
        </p>
      </HoverCardContent>
    </HoverCard>
  );
}

const demoToaster = createToaster({ duration: 5000 });

function ToastDemo() {
  const note = atom("Click any button to trigger a live toast.");

  watch.once(() => () => {
    demoToaster.dismiss();
  });

  const showDefault = () => {
    const id = demoToaster("Event created", {
      action: {
        dismiss: true,
        label: "Undo",
        onAction: () => {
          note.set("Undid event creation.");
          demoToaster.dismiss(id);
        },
      },
      description: "Sunday, December 3 at 9:00 AM",
    });
    note.set("Toast shown (hover to pause, swipe or press × to dismiss).");
  };

  const showPromise = () => {
    note.set("Running async promise toast...");
    demoToaster.promise(
      new Promise<{ name: string }>((resolve) => {
        setTimeout(() => resolve({ name: "Event" }), 1400);
      }),
      {
        error: "Could not create event.",
        loading: "Creating event…",
        success: (data) => `${data.name} created.`,
      },
    );
  };

  const renderBadge = (type: string) => {
    if (type === "loading") {
      return <span aria-hidden="true" class={spinner({ size: "sm" })} />;
    }
    if (type === "success") {
      return <span aria-hidden="true">✓</span>;
    }
    if (type === "info") {
      return <span aria-hidden="true">ℹ</span>;
    }
    if (type === "warning") {
      return <span aria-hidden="true">⚠</span>;
    }
    if (type === "error") {
      return <span aria-hidden="true">✕</span>;
    }

    return null;
  };

  return (
    <div style="display:flex;flex-direction:column;align-items:center;gap:12px">
      <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
        <Button class={button({ size: "sm", variant: "outline" })} onclick={showDefault}>
          Show Toast
        </Button>
        <Button
          class={button({ size: "sm", variant: "outline" })}
          onclick={() =>
            demoToaster.success("Event has been created.", {
              description: "Synced across all devices.",
            })
          }
        >
          Success
        </Button>
        <Button
          class={button({ size: "sm", variant: "outline" })}
          onclick={() => demoToaster.info("Arrive 10 minutes before the event.")}
        >
          Info
        </Button>
        <Button
          class={button({ size: "sm", variant: "outline" })}
          onclick={() => demoToaster.warning("The event cannot start before 8:00 AM.")}
        >
          Warning
        </Button>
        <Button
          class={button({ size: "sm", variant: "outline" })}
          onclick={() =>
            demoToaster.error("The event could not be created.", {
              priority: "assertive",
            })
          }
        >
          Error
        </Button>
        <Button class={button({ size: "sm" })} onclick={showPromise}>
          Promise
        </Button>
      </div>
      <span style="font-size:0.75rem;opacity:0.7">{note()}</span>

      <ToastRegion
        toaster={demoToaster}
        side="bottom"
        align="end"
        maxVisible={3}
        class={(s) => toastRegion({ expanded: s.expanded, stacked: true })}
      >
        {(_data, item) => (
          <Toast
            class={(s) =>
              toast({
                expanded: s.expanded,
                front: s.front,
                leaving: s.leaving,
                stacked: true,
                variant: s.type,
              })
            }
          >
            <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1">
              {renderBadge(item.toast.type)}
              <div style="min-width:0">
                <ToastTitle class={toastTitle()} />
                <ToastDescription class={toastDescription()} />
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
              {item.toast.action && <ToastAction class={toastAction()} />}
              <ToastClose aria-label="Dismiss" class={toastClose()}>
                ×
              </ToastClose>
            </div>
          </Toast>
        )}
      </ToastRegion>
    </div>
  );
}

function TabsDemo() {
  return (
    <div style="display:flex;flex-direction:column;gap:18px;width:100%;max-width:380px">
      <Tabs defaultValue="account" class={tabs()}>
        <TabsList class={tabsList()}>
          <TabsTab value="account" class={(s) => tabsTab({ selected: s.selected })}>
            Account
          </TabsTab>
          <TabsTab value="tokens" class={(s) => tabsTab({ selected: s.selected })}>
            Tokens
          </TabsTab>
        </TabsList>
        <TabsPanel value="account" class={tabsPanel()}>
          Default pill-style tabs from coatx/tabs.
        </TabsPanel>
        <TabsPanel value="tokens" class={tabsPanel()}>
          {"Override tokens with themeStyle({ colors })."}
        </TabsPanel>
      </Tabs>

      <Tabs defaultValue="css" class={tabs()}>
        <TabsList class={tabsList({ variant: "line" })}>
          <TabsTab value="css" class={(s) => tabsTab({ selected: s.selected, variant: "line" })}>
            Zero-compiler
          </TabsTab>
          <TabsTab value="stylex" class={(s) => tabsTab({ selected: s.selected, variant: "line" })}>
            StyleX
          </TabsTab>
        </TabsList>
        <TabsPanel value="css" class={tabsPanel()}>
          Line-variant tabs with bottom active indicator.
        </TabsPanel>
        <TabsPanel value="stylex" class={tabsPanel()}>
          Compose directly with tabsStyles in StyleX apps.
        </TabsPanel>
      </Tabs>
    </div>
  );
}

function MenuDemo() {
  const last = atom("None");
  const showToolbar = atom(true);

  return (
    <div style="display:flex;flex-direction:column;align-items:center;gap:14px">
      <Menubar aria-label="Editor" class={menubar()}>
        <Menu>
          <MenuTrigger class={(s) => menubarTrigger({ active: s.open })}>File</MenuTrigger>
          <MenuContent class={menuContent()}>
            <MenuItem
              onSelect={() => last.set("New tab")}
              class={(s) => menuItem({ highlighted: s.highlighted })}
            >
              New Tab <MenuShortcut class={menuShortcut()}>⌘T</MenuShortcut>
            </MenuItem>
            <MenuSub>
              <MenuSubTrigger class={(s) => menuSubTrigger({ open: s.open })}>
                Share <span style="margin-left:auto">›</span>
              </MenuSubTrigger>
              <MenuSubContent class={menuContent()}>
                <MenuItem
                  onSelect={() => last.set("Copy link")}
                  class={(s) => menuItem({ highlighted: s.highlighted })}
                >
                  Copy link
                </MenuItem>
                <MenuItem
                  onSelect={() => last.set("Email")}
                  class={(s) => menuItem({ highlighted: s.highlighted })}
                >
                  Email
                </MenuItem>
              </MenuSubContent>
            </MenuSub>
            <MenuSeparator class={menuSeparator()} />
            <MenuItem
              onSelect={() => last.set("Print")}
              class={(s) => menuItem({ highlighted: s.highlighted })}
            >
              Print <MenuShortcut class={menuShortcut()}>⌘P</MenuShortcut>
            </MenuItem>
          </MenuContent>
        </Menu>

        <Menu>
          <MenuTrigger class={(s) => menubarTrigger({ active: s.open })}>View</MenuTrigger>
          <MenuContent class={menuContent()}>
            <MenuCheckboxItem
              checked={showToolbar()}
              onCheckedChange={(v) => showToolbar.set(v)}
              class={(s) => menuCheckboxItem({ highlighted: s.highlighted })}
            >
              <MenuItemIndicator style="position:absolute;left:8px">✓</MenuItemIndicator>
              Always Show Toolbar
            </MenuCheckboxItem>
          </MenuContent>
        </Menu>
      </Menubar>

      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px">
        <Menu>
          <MenuTrigger class={button({ size: "sm", variant: "outline" })}>
            Dropdown ({last()})
          </MenuTrigger>
          <MenuContent class={menuContent()}>
            <MenuItem
              onSelect={() => last.set("Duplicate")}
              class={(s) => menuItem({ highlighted: s.highlighted })}
            >
              Duplicate <MenuShortcut class={menuShortcut()}>⌘D</MenuShortcut>
            </MenuItem>
            <MenuItem
              onSelect={() => last.set("Archive")}
              class={(s) => menuItem({ highlighted: s.highlighted })}
            >
              Archive <MenuShortcut class={menuShortcut()}>⌘E</MenuShortcut>
            </MenuItem>
            <MenuSeparator class={menuSeparator()} />
            <MenuItem
              onSelect={() => last.set("Delete")}
              class={(s) => menuItem({ destructive: true, highlighted: s.highlighted }).class}
            >
              Delete <MenuShortcut class={menuShortcut()}>⌫</MenuShortcut>
            </MenuItem>
          </MenuContent>
        </Menu>

        <Menu>
          <MenuContextTrigger style="border:1px dashed oklch(0.5 0 0 / 0.35);border-radius:8px;padding:8px 14px;font-size:0.8125rem;cursor:context-menu;user-select:none">
            Right-click here (Context Menu)
          </MenuContextTrigger>
          <MenuContent class={menuContent()}>
            <MenuItem
              onSelect={() => last.set("Back")}
              class={(s) => menuItem({ highlighted: s.highlighted })}
            >
              Back <MenuShortcut class={menuShortcut()}>⌘[</MenuShortcut>
            </MenuItem>
            <MenuItem
              onSelect={() => last.set("Reload")}
              class={(s) => menuItem({ highlighted: s.highlighted })}
            >
              Reload <MenuShortcut class={menuShortcut()}>⌘R</MenuShortcut>
            </MenuItem>
          </MenuContent>
        </Menu>
      </div>
    </div>
  );
}

function AccordionDemo() {
  return (
    <div style="width:100%;max-width:400px">
      <Accordion defaultValue={["q1"]} class={accordion()}>
        <AccordionItem value="q1" class={accordionItem()}>
          <AccordionHeader class={accordionHeader()}>
            <AccordionTrigger class={(s) => accordionTrigger({ open: s.open })}>
              Does coatx require a StyleX plugin?
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel class={accordionContent()}>
            No. Import coatx/styles.css once and pass each recipe class string to the class of any
            HTML element or @ilha/ui-sdk part.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="q2" class={accordionItem()}>
          <AccordionHeader class={accordionHeader()}>
            <AccordionTrigger class={(s) => accordionTrigger({ open: s.open })}>
              Can StyleX apps still compose styles?
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel class={accordionContent()}>
            Yes — every module exports its compiled StyleX map plus tokens.stylex with matching CSS
            variable hashes.
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

function CommandDemo() {
  return (
    <div style="width:100%;max-width:360px">
      <Command class={command()}>
        <div class={commandInputWrapper()}>
          <CommandInput
            aria-label="Search commands"
            placeholder="Type a command or search..."
            class={commandInput()}
          />
        </div>
        <CommandList class={commandList()}>
          <CommandGroup class={commandGroup()}>
            <CommandGroupLabel class={commandGroupHeading()}>Suggestions</CommandGroupLabel>
            <CommandItem value="button" class={(s) => commandItem({ highlighted: s.highlighted })}>
              Button <span class={commandShortcut()}>⌘B</span>
            </CommandItem>
            <CommandItem value="dialog" class={(s) => commandItem({ highlighted: s.highlighted })}>
              Dialog <span class={commandShortcut()}>⌘D</span>
            </CommandItem>
            <CommandItem value="theming" class={(s) => commandItem({ highlighted: s.highlighted })}>
              Theming <span class={commandShortcut()}>⌘T</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <CommandEmpty class={commandEmpty()}>No results found.</CommandEmpty>
      </Command>
    </div>
  );
}

function PaginationDemo() {
  return (
    <Pagination aria-label="Pagination" pageCount={5} defaultPage={2} class={pagination()}>
      <PaginationList class={paginationContent()}>
        {[1, 2, 3].map((p) => (
          <PaginationItem key={p} class={paginationItem()}>
            <PaginationLink page={p} class={(s) => paginationLink({ active: s.current })} />
          </PaginationItem>
        ))}
        <PaginationItem class={paginationItem()}>
          <PaginationEllipsis class={paginationEllipsis()} />
        </PaginationItem>
        <PaginationItem class={paginationItem()}>
          <PaginationLink page={5} class={(s) => paginationLink({ active: s.current })} />
        </PaginationItem>
      </PaginationList>
    </Pagination>
  );
}

function BreadcrumbDemo() {
  return (
    <nav aria-label="Breadcrumb" class={breadcrumb()}>
      <ol class={breadcrumbList()}>
        <li class={breadcrumbItem()}>
          <a href="#home" class={breadcrumbLink()} onclick={(e) => e.preventDefault()}>
            Docs
          </a>
        </li>
        <li class={breadcrumbSeparator()} aria-hidden="true">
          /
        </li>
        <li class={breadcrumbItem()}>
          <span class={breadcrumbEllipsis()}>…</span>
        </li>
        <li class={breadcrumbSeparator()} aria-hidden="true">
          /
        </li>
        <li class={breadcrumbItem()}>
          <a href="#components" class={breadcrumbLink()} onclick={(e) => e.preventDefault()}>
            Components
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
}

const DEMOS: Record<DemoName, () => JSX.Element> = {
  accordion: AccordionDemo,
  alert: AlertDemo,
  "aspect-ratio": AspectRatioDemo,
  avatar: AvatarDemo,
  badge: BadgeDemo,
  breadcrumb: BreadcrumbDemo,
  button: ButtonDemo,
  "button-group": ButtonGroupDemo,
  calendar: CalendarDemo,
  card: CardDemo,
  carousel: CarouselDemo,
  chart: ChartDemo,
  checkbox: CheckboxDemo,
  collapsible: CollapsibleDemo,
  combobox: ComboboxDemo,
  command: CommandDemo,
  "date-picker": DatePickerDemo,
  dialog: DialogDemo,
  drawer: DrawerDemo,
  empty: EmptyDemo,
  field: FieldDemo,
  hero: HeroDemo,
  "hover-card": HoverCardDemo,
  input: InputDemo,
  "input-otp": InputOtpDemo,
  item: ItemDemo,
  kbd: KbdDemo,
  label: LabelDemo,
  menu: MenuDemo,
  "native-select": NativeSelectDemo,
  "navigation-menu": NavigationMenuDemo,
  pagination: PaginationDemo,
  popover: PopoverDemo,
  progress: ProgressDemo,
  radio: RadioDemo,
  resizable: ResizableDemo,
  "scroll-area": ScrollAreaDemo,
  "segmented-control": SegmentedControlDemo,
  select: SelectDemo,
  separator: SeparatorDemo,
  sheet: SheetDemo,
  sidebar: SidebarDemo,
  skeleton: SkeletonDemo,
  slider: SliderDemo,
  spinner: SpinnerDemo,
  switch: SwitchDemo,
  table: TableDemo,
  tabs: TabsDemo,
  textarea: TextareaDemo,
  theming: HeroDemo,
  toast: ToastDemo,
  toggle: ToggleDemo,
  tooltip: TooltipDemo,
  typography: TypographyDemo,
};

export function ComponentDemo(props: { name: DemoName }) {
  const mode = atom<ThemeMode>("light");
  const accentId = atom("neutral");

  const currentMode = mode();
  const activeAccent = ACCENTS.find((a) => a.id === accentId()) ?? ACCENTS[0];
  const overrides = currentMode === "dark" ? activeAccent.dark : activeAccent.light;
  const scoped = theme(currentMode);
  const scopedStyle = overrides ? themeStyle({ colors: overrides }) : undefined;
  const Render = DEMOS[props.name] ?? ButtonDemo;

  return (
    <div
      class={scoped}
      style={[
        scopedStyle,
        "border:1px solid oklch(0.5 0 0 / 0.18)",
        "border-radius:12px",
        "overflow:visible",
        `background:${currentMode === "dark" ? "oklch(0.145 0 0)" : "oklch(1 0 0)"}`,
        `color:${currentMode === "dark" ? "oklch(0.985 0 0)" : "oklch(0.145 0 0)"}`,
      ]
        .filter(Boolean)
        .join(";")}
    >
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;border-bottom:1px solid oklch(0.5 0 0 / 0.14)">
        <div style="display:inline-flex;align-items:center;gap:6px">
          {ACCENTS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              aria-label={`${preset.label} accent`}
              title={preset.label}
              onclick={() => accentId.set(preset.id)}
              style={`width:16px;height:16px;border-radius:9999px;cursor:pointer;padding:0;background:${preset.swatch};border:2px solid ${
                preset.id === activeAccent.id
                  ? currentMode === "dark"
                    ? "#fff"
                    : "#111"
                  : "transparent"
              }`}
            />
          ))}
        </div>
        <SegmentedControl
          aria-label="Preview theme"
          value={currentMode}
          onValueChange={(next) => {
            if (next === "light" || next === "dark") {
              mode.set(next);
            }
          }}
          class={segmentedControl()}
        >
          <SegmentedControlItem
            value="light"
            class={(s) => segmentedControlItem({ checked: s.checked, size: "sm" })}
          >
            Light
          </SegmentedControlItem>
          <SegmentedControlItem
            value="dark"
            class={(s) => segmentedControlItem({ checked: s.checked, size: "sm" })}
          >
            Dark
          </SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div style="display:flex;align-items:center;justify-content:center;padding:28px 20px;min-height:140px">
        <Render />
      </div>
    </div>
  );
}
