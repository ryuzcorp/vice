import { Button } from "@ilha/ui-sdk/button";
import {
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  type CalendarGridCell,
} from "@ilha/ui-sdk/calendar";
import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from "@ilha/ui-sdk/carousel";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ilha/ui-sdk/collapsible";
import {
  Combobox,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxValue,
} from "@ilha/ui-sdk/combobox";
import {
  DatePicker,
  DatePickerContent,
  DatePickerHint,
  DatePickerInput,
  DatePickerTrigger,
} from "@ilha/ui-sdk/date-picker";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHandle,
  DrawerTitle,
  DrawerTrigger,
} from "@ilha/ui-sdk/drawer";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@ilha/ui-sdk/navigation-menu";
import { OTPInput, OTPInputGroup, OTPInputSeparator, OTPInputSlot } from "@ilha/ui-sdk/otp-input";
import { Resizable, ResizableHandle, ResizablePanel } from "@ilha/ui-sdk/resizable";
import { aspectRatio, aspectRatioContent, type AspectRatioPreset } from "coatx/aspect-ratio";
import { badge } from "coatx/badge";
import { button } from "coatx/button";
import { buttonGroup, buttonGroupSeparator, buttonGroupText } from "coatx/button-group";
import {
  calendar,
  calendarDay,
  calendarGrid,
  calendarHeader,
  calendarHeading,
  calendarNavButton,
  calendarWeekday,
} from "coatx/calendar";
import {
  carousel,
  carouselContent,
  carouselDot,
  carouselDots,
  carouselItem,
  carouselNext,
  carouselPrevious,
  carouselViewport,
} from "coatx/carousel";
import {
  chartContainer,
  chartLegend,
  chartLegendItem,
  chartLegendSwatch,
  chartTooltip,
  chartTooltipIndicator,
  chartTooltipItem,
  chartTooltipLabel,
} from "coatx/chart";
import {
  collapsible,
  collapsibleChevron,
  collapsibleContent,
  collapsibleTrigger,
} from "coatx/collapsible";
import {
  combobox,
  comboboxChip,
  comboboxChipRemove,
  comboboxChips,
  comboboxContent,
  comboboxEmpty,
  comboboxGroup,
  comboboxInput,
  comboboxItem,
  comboboxLabel,
  comboboxList,
} from "coatx/combobox";
import {
  drawerBackdrop,
  drawerContent,
  drawerDescription,
  drawerFooter,
  drawerHandle,
  drawerHeader,
  drawerTitle,
  type DrawerDirection,
} from "coatx/drawer";
import {
  empty,
  emptyContent,
  emptyDescription,
  emptyHeader,
  emptyMedia,
  emptyTitle,
} from "coatx/empty";
import { input } from "coatx/input";
import { inputOtp, inputOtpGroup, inputOtpSeparator, inputOtpSlot } from "coatx/input-otp";
import {
  item,
  itemActions,
  itemContent,
  itemDescription,
  itemGroup,
  itemMedia,
  itemSeparator,
  itemTitle,
} from "coatx/item";
import { nativeSelect, nativeSelectIcon, nativeSelectWrapper } from "coatx/native-select";
import {
  navigationMenu,
  navigationMenuItem,
  navigationMenuLink,
  navigationMenuList,
  navigationMenuTrigger,
  navigationMenuViewport,
} from "coatx/navigation-menu";
import { popoverContent } from "coatx/popover";
import {
  resizableHandle,
  resizableHandleGrip,
  resizablePanel,
  resizablePanelGroup,
} from "coatx/resizable";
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
  sidebarSeparator,
  sidebarTrigger,
} from "coatx/sidebar";
import { spinner } from "coatx/spinner";
import { colors } from "coatx/tokens.stylex";
import { blockquote, h2, h3, inlineCode, lead, list, muted, p, small } from "coatx/typography";
import { atom } from "ilha";

const COMBOBOX_OPTIONS = [
  { label: "TypeScript", value: "ts" },
  { label: "StyleX", value: "stylex" },
  { label: "Ilha", value: "ilha" },
  { label: "Astro", value: "astro" },
  { label: "Bun", value: "bun" },
];

const CAROUSEL_SLIDES = [
  {
    desc: "Scoped oklch variables with zero global CSS resets.",
    title: "Scoped Tokens",
  },
  {
    desc: "Deduplicated atomic StyleX rules in 38.6 kB uncompressed.",
    title: "Compact CSS",
  },
  {
    desc: "Plain class strings everywhere — drop into any framework's class.",
    title: "Framework Agnostic",
  },
  {
    desc: "Native touch scroll-snap and keyboard arrow navigation.",
    title: "Real Carousel",
  },
];

export function AspectRatioDemo() {
  const ratio = atom<AspectRatioPreset>("16/9");
  const presets: AspectRatioPreset[] = ["16/9", "4/3", "1/1", "21/9"];

  return (
    <div style="display:flex;flex-direction:column;gap:12px;width:100%;max-width:360px">
      <div style="display:flex;gap:6px;justify-content:center">
        {presets.map((preset) => (
          <Button
            key={preset}
            class={button({
              size: "xs",
              variant: ratio() === preset ? "default" : "outline",
            })}
            onclick={() => ratio.set(preset)}
          >
            {preset}
          </Button>
        ))}
      </div>
      <div
        class={aspectRatio({ ratio: ratio() })}
        style="background:linear-gradient(135deg, oklch(0.62 0.16 250 / 0.25), oklch(0.65 0.19 41 / 0.25));border:1px solid oklch(0.5 0 0 / 0.2)"
      >
        <div
          class={aspectRatioContent()}
          style="display:flex;align-items:center;justify-content:center;font-weight:600;font-size:0.875rem"
        >
          {ratio()} frame
        </div>
      </div>
    </div>
  );
}

export function ButtonGroupDemo() {
  const active = atom("Week");

  return (
    <div style="display:flex;flex-direction:column;align-items:center;gap:14px">
      <div class={buttonGroup()}>
        <span class={buttonGroupText()}>Range</span>
        {["Day", "Week", "Month"].map((unit) => (
          <Button
            key={unit}
            class={button({
              size: "sm",
              variant: active() === unit ? "default" : "outline",
            })}
            onclick={() => active.set(unit)}
          >
            {unit}
          </Button>
        ))}
      </div>
      <div class={buttonGroup()}>
        <Button class={button({ size: "sm", variant: "outline" })}>Archive</Button>
        <div class={buttonGroupSeparator()} />
        <Button class={button({ size: "sm", variant: "outline" })}>Report</Button>
        <div class={buttonGroupSeparator()} />
        <Button class={button({ size: "sm", variant: "outline" })}>Snooze</Button>
      </div>
    </div>
  );
}

export function CalendarDemo() {
  const selected = atom<string | null>("2026-12-12");

  return (
    <div style="display:flex;flex-direction:column;align-items:center;gap:10px">
      <Calendar
        mode="single"
        defaultMonth="2026-12"
        today="2026-12-05"
        value={selected()}
        onValueChange={(next) => selected.set(typeof next === "string" ? next : null)}
        class={calendar()}
      >
        <div class={calendarHeader()}>
          <CalendarPrevious aria-label="Previous month" class={calendarNavButton()}>
            ‹
          </CalendarPrevious>
          <CalendarHeading class={calendarHeading()} />
          <CalendarNext aria-label="Next month" class={calendarNavButton()}>
            ›
          </CalendarNext>
        </div>
        <CalendarGrid class={calendarGrid()}>
          <CalendarWeekdays>
            {(index: number) => <CalendarWeekday index={index} class={calendarWeekday()} />}
          </CalendarWeekdays>
          <CalendarWeeks>
            {(cell: CalendarGridCell) => (
              <CalendarDay
                value={cell.date}
                class={(s) =>
                  calendarDay({
                    disabled: s.disabled,
                    outside: s.outside,
                    rangeEnd: s.rangeEnd,
                    rangeMiddle: s.inRange && !s.rangeStart && !s.rangeEnd,
                    rangeStart: s.rangeStart,
                    selected: s.selected,
                    today: s.today,
                  })
                }
              />
            )}
          </CalendarWeeks>
        </CalendarGrid>
      </Calendar>
      <span style="font-size:0.75rem;opacity:0.7">
        Selected: {selected() ?? "None"} (use arrow keys or ‹ › to change months)
      </span>
    </div>
  );
}

export function CarouselDemo() {
  return (
    <Carousel
      aria-label="CoatX highlights"
      slidesPerPage={1}
      class={carousel()}
      style="max-width:380px"
    >
      <CarouselViewport class={carouselViewport()}>
        <CarouselContent class={carouselContent()}>
          {CAROUSEL_SLIDES.map((slide, idx) => (
            <CarouselItem
              key={slide.title}
              aria-label={`Slide ${idx + 1}: ${slide.title}`}
              class={carouselItem()}
            >
              <div style="border:1px solid oklch(0.5 0 0 / 0.18);border-radius:10px;padding:28px 48px;text-align:center">
                <div style="font-size:0.75rem;opacity:0.65;margin-bottom:4px">
                  Slide {idx + 1} / {CAROUSEL_SLIDES.length}
                </div>
                <div style="font-weight:600;margin-bottom:4px">{slide.title}</div>
                <div style="font-size:0.8125rem;opacity:0.75">{slide.desc}</div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselViewport>
      <CarouselPrevious aria-label="Previous slide" class={carouselPrevious()}>
        ‹
      </CarouselPrevious>
      <CarouselNext aria-label="Next slide" class={carouselNext()}>
        ›
      </CarouselNext>
      <CarouselIndicatorGroup aria-label="Slides" class={carouselDots()}>
        {CAROUSEL_SLIDES.map((slide, i) => (
          <CarouselIndicator
            key={slide.title}
            page={i}
            aria-label={`Go to slide ${i + 1}`}
            class={(s) => carouselDot({ active: s.current })}
          />
        ))}
      </CarouselIndicatorGroup>
    </Carousel>
  );
}

export function ChartDemo() {
  const hovered = atom(2);
  const data = [
    { desktop: 48, label: "Jan", mobile: 32 },
    { desktop: 74, label: "Feb", mobile: 46 },
    { desktop: 92, label: "Mar", mobile: 64 },
    { desktop: 66, label: "Apr", mobile: 52 },
    { desktop: 84, label: "May", mobile: 58 },
  ];
  const point = data[hovered()] ?? data[0];

  return (
    <div style="width:100%;max-width:420px;display:flex;flex-direction:column;gap:10px">
      <div class={chartContainer()}>
        <div style="display:grid;grid-template-columns:repeat(5, 1fr);gap:10px;align-items:end;height:140px;padding:8px 4px">
          {data.map((d, i) => (
            <button
              key={d.label}
              type="button"
              onmouseenter={() => hovered.set(i)}
              onfocus={() => hovered.set(i)}
              onclick={() => hovered.set(i)}
              style="display:flex;flex-direction:column;align-items:center;gap:6px;background:transparent;border:0;cursor:pointer;padding:0;color:inherit"
            >
              <div style="display:flex;align-items:end;gap:4px;height:108px">
                <div
                  style={`width:14px;height:${d.desktop}px;border-radius:4px 4px 0 0;background:${colors.chart1};opacity:${hovered() === i ? 1 : 0.72}`}
                />
                <div
                  style={`width:14px;height:${d.mobile}px;border-radius:4px 4px 0 0;background:${colors.chart2};opacity:${hovered() === i ? 1 : 0.72}`}
                />
              </div>
              <span style="font-size:0.75rem;opacity:0.7">{d.label}</span>
            </button>
          ))}
        </div>
        <div class={chartLegend()}>
          <span class={chartLegendItem()}>
            <span class={chartLegendSwatch({ series: 1 })} /> Desktop
          </span>
          <span class={chartLegendItem()}>
            <span class={chartLegendSwatch({ series: 2 })} /> Mobile
          </span>
        </div>
      </div>
      <div class={chartTooltip()} style="align-self:center">
        <div class={chartTooltipLabel()}>{point?.label} 2026</div>
        <div class={chartTooltipItem()}>
          <span style="display:inline-flex;align-items:center;gap:6px">
            <span class={chartTooltipIndicator({ indicator: "dot", series: 1 })} />
            Desktop
          </span>
          <strong>{point?.desktop}k</strong>
        </div>
        <div class={chartTooltipItem()}>
          <span style="display:inline-flex;align-items:center;gap:6px">
            <span class={chartTooltipIndicator({ indicator: "line", series: 2 })} />
            Mobile
          </span>
          <strong>{point?.mobile}k</strong>
        </div>
      </div>
    </div>
  );
}

export function CollapsibleDemo() {
  return (
    <div style="width:100%;max-width:340px">
      <Collapsible defaultOpen={true} class={collapsible()}>
        <CollapsibleTrigger class={(s) => collapsibleTrigger({ open: s.open })}>
          <span>@ilhajs/coatx starred packages</span>
          <span>Toggle</span>
        </CollapsibleTrigger>
        <div style="border:1px solid oklch(0.5 0 0 / 0.16);border-radius:8px;padding:8px 12px;font-size:0.875rem">
          coatx/styles.css
        </div>
        <CollapsiblePanel class={collapsibleContent()}>
          <div style="border:1px solid oklch(0.5 0 0 / 0.16);border-radius:8px;padding:8px 12px;font-size:0.875rem">
            @ilha/ui-sdk
          </div>
          <div style="border:1px solid oklch(0.5 0 0 / 0.16);border-radius:8px;padding:8px 12px;font-size:0.875rem">
            @stylexjs/stylex
          </div>
        </CollapsiblePanel>
      </Collapsible>
      <details class={collapsible()}>
        <summary class={collapsibleTrigger()}>
          <span>Native details element</span>
          <span class={collapsibleChevron()}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </summary>
        <div class={collapsibleContent()}>
          <div style="border:1px solid oklch(0.5 0 0 / 0.16);border-radius:8px;padding:8px 12px;font-size:0.875rem">
            No state wiring: the panel follows the details open state.
          </div>
        </div>
      </details>
    </div>
  );
}

export function ComboboxDemo() {
  const picked = atom<string[]>(["ts", "stylex"]);

  const labelFor = (val: string) => COMBOBOX_OPTIONS.find((o) => o.value === val)?.label ?? val;

  return (
    <div class={combobox()} style="max-width:340px">
      <Combobox
        multiple
        value={picked()}
        onValueChange={(next) => picked.set((next as string[]) ?? [])}
        itemToLabel={(v) => labelFor(String(v))}
      >
        <ComboboxChips class={comboboxChips()}>
          <ComboboxValue>
            {(state) =>
              (state.value as string[]).map((val, index) => (
                <ComboboxChip key={val} value={val} class={comboboxChip()}>
                  {state.labels[index]}
                  <ComboboxChipRemove
                    aria-label={`Remove ${state.labels[index]}`}
                    class={comboboxChipRemove()}
                  >
                    ×
                  </ComboboxChipRemove>
                </ComboboxChip>
              ))
            }
          </ComboboxValue>
          <ComboboxInput
            aria-label="Filter stack"
            placeholder={picked().length ? "Add more..." : "Search stack..."}
            class={comboboxInput()}
          />
        </ComboboxChips>
        <ComboboxContent sideOffset={6} class={comboboxContent()}>
          <ComboboxEmpty class={comboboxEmpty()}>No matching frameworks.</ComboboxEmpty>
          <ComboboxList class={comboboxList()}>
            <ComboboxGroup class={comboboxGroup()}>
              <ComboboxGroupLabel class={comboboxLabel()}>Frameworks & tools</ComboboxGroupLabel>
              {COMBOBOX_OPTIONS.map((opt) => (
                <ComboboxItem
                  key={opt.value}
                  value={opt.value}
                  label={opt.label}
                  class={(s) =>
                    comboboxItem({
                      disabled: s.disabled,
                      highlighted: s.highlighted,
                      selected: s.selected,
                    })
                  }
                >
                  <span>{opt.label}</span>
                  <ComboboxItemIndicator style="margin-left:auto">✓</ComboboxItemIndicator>
                </ComboboxItem>
              ))}
            </ComboboxGroup>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}

export function DatePickerDemo() {
  return (
    <DatePicker
      locale="en-US"
      defaultValue="2026-12-15"
      style="display:flex;flex-direction:column;gap:6px;width:100%;max-width:260px"
    >
      <div style="display:flex;gap:6px;align-items:center">
        <DatePickerInput aria-label="Event date" class={input({ size: "sm" })} />
        <DatePickerTrigger
          aria-label="Open calendar"
          class={button({ size: "iconSm", variant: "outline" })}
        >
          📅
        </DatePickerTrigger>
      </div>
      <DatePickerHint style="font-size:0.75rem;opacity:0.7">
        {(state) => `Type a date like ${state.example} or open the calendar`}
      </DatePickerHint>
      <DatePickerContent sideOffset={6} class={popoverContent()} style="padding:10px;width:auto">
        <div class={calendarHeader()}>
          <CalendarPrevious aria-label="Previous month" class={calendarNavButton()}>
            ‹
          </CalendarPrevious>
          <CalendarHeading class={calendarHeading()} />
          <CalendarNext aria-label="Next month" class={calendarNavButton()}>
            ›
          </CalendarNext>
        </div>
        <CalendarGrid class={calendarGrid()}>
          <CalendarWeekdays>
            {(index: number) => <CalendarWeekday index={index} class={calendarWeekday()} />}
          </CalendarWeekdays>
          <CalendarWeeks>
            {(cell: CalendarGridCell) => (
              <CalendarDay
                value={cell.date}
                class={(s) =>
                  calendarDay({
                    disabled: s.disabled,
                    outside: s.outside,
                    selected: s.selected,
                    today: s.today,
                  })
                }
              />
            )}
          </CalendarWeeks>
        </CalendarGrid>
      </DatePickerContent>
    </DatePicker>
  );
}

export function DrawerDemo() {
  const directions: DrawerDirection[] = ["bottom", "right", "left", "top"];

  return (
    <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
      {directions.map((dir) => (
        <Drawer
          key={dir}
          side={dir}
          snapPoints={dir === "bottom" ? [0.5, 1] : undefined}
          defaultSnapPoint={dir === "bottom" ? 0.5 : undefined}
        >
          <DrawerTrigger class={button({ size: "sm", variant: "outline" })}>
            Open {dir}
          </DrawerTrigger>
          <DrawerBackdrop class={drawerBackdrop()} />
          <DrawerContent class={drawerContent({ direction: dir })}>
            {(dir === "bottom" || dir === "top") && (
              <DrawerHandle aria-label="Resize drawer" class={drawerHandle()} />
            )}
            <div class={drawerHeader()}>
              <DrawerTitle class={drawerTitle()}>Move goal ({dir})</DrawerTitle>
              <DrawerDescription class={drawerDescription()}>
                Real swipe/drag drawer via @ilha/ui-sdk/drawer with snap points, Escape dismiss, and
                focus trap.
              </DrawerDescription>
            </div>
            <div class={drawerFooter()}>
              <DrawerClose class={button()}>Save goal</DrawerClose>
              <DrawerClose class={button({ variant: "outline" })}>Cancel</DrawerClose>
            </div>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  );
}

export function EmptyDemo() {
  return (
    <div class={empty()} style="max-width:380px">
      <div class={emptyHeader()}>
        <div class={emptyMedia({ variant: "icon" })} aria-hidden="true">
          ✦
        </div>
        <h3 class={emptyTitle()}>No projects yet</h3>
        <p class={emptyDescription()}>
          Create your first workspace to manage tokens, themes, and deployments.
        </p>
      </div>
      <div class={emptyContent()}>
        <Button class={button({ size: "sm" })}>Create project</Button>
      </div>
    </div>
  );
}

export function InputOtpDemo() {
  return (
    <OTPInput
      maxLength={6}
      defaultValue="482"
      aria-label="One-time verification code"
      class={inputOtp()}
    >
      <OTPInputGroup class={inputOtpGroup()}>
        <OTPInputSlot index={0} class={(s) => inputOtpSlot({ active: s.active })} />
        <OTPInputSlot index={1} class={(s) => inputOtpSlot({ active: s.active })} />
        <OTPInputSlot index={2} class={(s) => inputOtpSlot({ active: s.active })} />
      </OTPInputGroup>
      <OTPInputSeparator class={inputOtpSeparator()}>-</OTPInputSeparator>
      <OTPInputGroup class={inputOtpGroup()}>
        <OTPInputSlot index={3} class={(s) => inputOtpSlot({ active: s.active })} />
        <OTPInputSlot index={4} class={(s) => inputOtpSlot({ active: s.active })} />
        <OTPInputSlot index={5} class={(s) => inputOtpSlot({ active: s.active })} />
      </OTPInputGroup>
    </OTPInput>
  );
}

export function ItemDemo() {
  const selected = atom("tokens");

  return (
    <div class={itemGroup()} style="max-width:400px">
      <div
        class={item({
          interactive: true,
          selected: selected() === "tokens",
          variant: "outline",
        })}
        onclick={() => selected.set("tokens")}
      >
        <div class={itemMedia({ variant: "icon" })} aria-hidden="true">
          ◈
        </div>
        <div class={itemContent()}>
          <div class={itemTitle()}>Design tokens</div>
          <p class={itemDescription()}>Semantic oklch colors, radii, shadows, and motion curves.</p>
        </div>
        <div class={itemActions()}>
          <span class={badge({ variant: "secondary" })}>v0.1</span>
        </div>
      </div>
      <hr class={itemSeparator()} />
      <div
        class={item({
          interactive: true,
          selected: selected() === "config",
          variant: "muted",
        })}
        onclick={() => selected.set("config")}
      >
        <div class={itemMedia({ variant: "icon" })} aria-hidden="true">
          ⚙
        </div>
        <div class={itemContent()}>
          <div class={itemTitle()}>Plain class strings</div>
          <p class={itemDescription()}>No adapters — pass the recipe result straight to class.</p>
        </div>
        <div class={itemActions()}>
          <Button class={button({ size: "xs", variant: "outline" })}>Edit</Button>
        </div>
      </div>
    </div>
  );
}

export function NativeSelectDemo() {
  const value = atom("bun");

  return (
    <div style="display:flex;flex-direction:column;gap:10px;width:100%;max-width:260px">
      <div class={nativeSelectWrapper()}>
        <select
          aria-label="Runtime"
          value={value()}
          class={nativeSelect()}
          onchange={(e) => value.set(e.currentTarget.value)}
        >
          <option value="bun">Bun</option>
          <option value="node">Node.js</option>
          <option value="deno">Deno</option>
        </select>
        <span class={nativeSelectIcon()}>▾</span>
      </div>
      <div class={nativeSelectWrapper()}>
        <select aria-label="Compact select" class={nativeSelect({ size: "sm" })}>
          <option value="sm">Small size (sm)</option>
          <option value="default">Default size</option>
        </select>
        <span class={nativeSelectIcon()}>▾</span>
      </div>
    </div>
  );
}

export function NavigationMenuDemo() {
  const picked = atom("Hover or tab through triggers");

  return (
    <div style="display:flex;flex-direction:column;align-items:center;gap:10px;min-height:170px">
      <NavigationMenu aria-label="Main" delay={120} class={navigationMenu()}>
        <NavigationMenuList class={navigationMenuList()}>
          <NavigationMenuItem value="getting-started" class={navigationMenuItem()}>
            <NavigationMenuTrigger class={(s) => navigationMenuTrigger({ open: s.open })}>
              Getting Started ▾
            </NavigationMenuTrigger>
            <NavigationMenuContent style="width:260px;padding:8px">
              <NavigationMenuLink
                href="#install"
                current
                class={(s) => navigationMenuLink({ active: s.current })}
                onclick={(e: MouseEvent) => {
                  e.preventDefault();
                  picked.set("Selected Installation");
                }}
              >
                <strong>Installation</strong>
                <span style="font-size:0.75rem;opacity:0.7">Zero-compiler or StyleX mode</span>
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#theming"
                class={(s) => navigationMenuLink({ active: s.current })}
                onclick={(e: MouseEvent) => {
                  e.preventDefault();
                  picked.set("Selected Theming");
                }}
              >
                <strong>Theming</strong>
                <span style="font-size:0.75rem;opacity:0.7">
                  Scoped oklch light & dark palettes
                </span>
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem value="components" class={navigationMenuItem()}>
            <NavigationMenuTrigger class={(s) => navigationMenuTrigger({ open: s.open })}>
              Components ▾
            </NavigationMenuTrigger>
            <NavigationMenuContent style="width:240px;padding:8px">
              <NavigationMenuLink
                href="#resizable"
                class={(s) => navigationMenuLink({ active: s.current })}
                onclick={(e: MouseEvent) => {
                  e.preventDefault();
                  picked.set("Selected Resizable");
                }}
              >
                <strong>Resizable</strong>
                <span style="font-size:0.75rem;opacity:0.7">Draggable split panels</span>
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#toast"
                class={(s) => navigationMenuLink({ active: s.current })}
                onclick={(e: MouseEvent) => {
                  e.preventDefault();
                  picked.set("Selected Toast");
                }}
              >
                <strong>Toast</strong>
                <span style="font-size:0.75rem;opacity:0.7">Stacked notifications & promises</span>
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
        <NavigationMenuViewport sideOffset={8} class={navigationMenuViewport()} />
      </NavigationMenu>
      <span style="font-size:0.75rem;opacity:0.7">{picked()}</span>
    </div>
  );
}

export function ResizableDemo() {
  return (
    <div style="width:100%;max-width:440px;height:180px;border:1px solid oklch(0.5 0 0 / 0.18);border-radius:10px;overflow:hidden">
      <Resizable orientation="horizontal" class={resizablePanelGroup()}>
        <ResizablePanel defaultSize={38} minSize={20} class={resizablePanel()}>
          <div style="display:flex;height:100%;align-items:center;justify-content:center;font-weight:600;font-size:0.875rem">
            Sidebar
          </div>
        </ResizablePanel>
        <ResizableHandle
          aria-label="Resize split view"
          class={(s) => resizableHandle({ dragging: s.dragging })}
        >
          <div class={resizableHandleGrip()}>⋮</div>
        </ResizableHandle>
        <ResizablePanel defaultSize={62} minSize={30} class={resizablePanel()}>
          <div style="display:flex;height:100%;align-items:center;justify-content:center;font-weight:600;font-size:0.875rem">
            Content
          </div>
        </ResizablePanel>
      </Resizable>
    </div>
  );
}

export function SidebarDemo() {
  const collapsed = atom(false);
  const activeItem = atom("Overview");

  return (
    <div
      class={sidebarProvider()}
      style="max-width:480px;height:240px;border:1px solid oklch(0.5 0 0 / 0.18);border-radius:10px;overflow:hidden"
    >
      <aside class={sidebar({ collapsed: collapsed() })}>
        <div class={sidebarHeader()}>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
            {!collapsed() && <span style="font-weight:600;font-size:0.875rem">coatx</span>}
            <button
              type="button"
              aria-label="Toggle sidebar"
              class={sidebarTrigger()}
              onclick={() => collapsed.update((v) => !v)}
            >
              ☰
            </button>
          </div>
        </div>
        <div class={sidebarContent()}>
          <div class={sidebarGroup()}>
            {!collapsed() && <div class={sidebarGroupLabel()}>Workspace</div>}
            <ul class={sidebarMenu()}>
              {[
                { badge: "4", label: "Overview" },
                { badge: "51", label: "Components" },
                { badge: "", label: "Themes" },
              ].map((entry) => (
                <li key={entry.label} class={sidebarMenuItem()}>
                  <button
                    type="button"
                    class={sidebarMenuButton({
                      active: activeItem() === entry.label,
                    })}
                    onclick={() => activeItem.set(entry.label)}
                  >
                    <span>{collapsed() ? entry.label[0] : entry.label}</span>
                    {!collapsed() && entry.badge && (
                      <span class={sidebarMenuBadge()}>{entry.badge}</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <hr class={sidebarSeparator()} />
        <div class={sidebarFooter()}>
          <span style="font-size:0.75rem;opacity:0.7">{collapsed() ? "v0" : "v0.1.0 · MIT"}</span>
        </div>
      </aside>
      <div class={sidebarInset()} style="padding:16px">
        <div style="font-weight:600;margin-bottom:4px">{activeItem()}</div>
        <div style="font-size:0.8125rem;opacity:0.75">
          Click the rail button to collapse or expand the sidebar.
        </div>
      </div>
    </div>
  );
}

export function SpinnerDemo() {
  return (
    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:16px">
      <span role="status" aria-label="Small loading" class={spinner({ size: "sm" })} />
      <span role="status" aria-label="Loading" class={spinner()} />
      <span role="status" aria-label="Large loading" class={spinner({ size: "lg" })} />
      <Button class={button({ disabled: true, size: "sm" })} disabled>
        <span class={spinner({ size: "sm" })} /> Deploying...
      </Button>
    </div>
  );
}

export function TypographyDemo() {
  return (
    <div style="display:flex;flex-direction:column;gap:10px;max-width:460px;text-align:left">
      <h2 class={h2()}>Typography scale</h2>
      <p class={lead()}>Zero-reset semantic typography recipes from coatx/typography.</p>
      <p class={p()}>
        Use <code class={inlineCode()}>coatx/typography</code> for headings, paragraphs, and prose
        blocks without clobbering surrounding page styles.
      </p>
      <h3 class={h3()}>Highlights</h3>
      <ul class={list()}>
        <li>Balanced headings with tight tracking</li>
        <li>Inline code chips using monospace font tokens</li>
      </ul>
      <blockquote class={blockquote()}>
        "Good defaults should never leak outside the elements you opt in."
      </blockquote>
      <div style="display:flex;gap:12px;align-items:baseline">
        <small class={small()}>Small caption</small>
        <span class={muted()}>Muted helper copy</span>
      </div>
    </div>
  );
}
