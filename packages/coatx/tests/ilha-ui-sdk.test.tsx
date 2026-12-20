// @vitest-environment happy-dom

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ilha/ui-sdk/accordion";
import { Avatar, AvatarFallback } from "@ilha/ui-sdk/avatar";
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
} from "@ilha/ui-sdk/calendar";
import type { CalendarGridCell } from "@ilha/ui-sdk/calendar";
import { Checkbox, CheckboxIndicator } from "@ilha/ui-sdk/checkbox";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@ilha/ui-sdk/collapsible";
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
  DrawerContent,
  DrawerDescription,
  DrawerHandle,
  DrawerTitle,
  DrawerTrigger,
} from "@ilha/ui-sdk/drawer";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@ilha/ui-sdk/menu";
import {
  OTPInput,
  OTPInputGroup,
  OTPInputSeparator,
  OTPInputSlot,
} from "@ilha/ui-sdk/otp-input";
import {
  Pagination,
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
  Resizable,
  ResizableHandle,
  ResizablePanel,
} from "@ilha/ui-sdk/resizable";
import {
  ScrollArea,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@ilha/ui-sdk/scroll-area";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@ilha/ui-sdk/segmented-control";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectList,
  SelectTrigger,
  SelectValue,
} from "@ilha/ui-sdk/select";
import { Switch, SwitchThumb } from "@ilha/ui-sdk/switch";
import {
  createToaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from "@ilha/ui-sdk/toast";
import { Toggle } from "@ilha/ui-sdk/toggle";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ilha/ui-sdk/tooltip";
import { renderToString } from "ilha";
import { render } from "ilha/test";
import { describe, expect, test } from "vite-plus/test";

import {
  accordion,
  accordionContent,
  accordionHeader,
  accordionItem,
  accordionTrigger,
} from "../dist/accordion.js";
import { avatar, avatarFallback } from "../dist/avatar.js";
import { button } from "../dist/button.js";
import {
  calendar,
  calendarDay,
  calendarGrid,
  calendarHeader,
  calendarHeading,
  calendarNavButton,
  calendarWeekday,
} from "../dist/calendar.js";
import { checkbox, checkboxIndicator } from "../dist/checkbox.js";
import {
  collapsible,
  collapsibleContent,
  collapsibleTrigger,
} from "../dist/collapsible.js";
import {
  command,
  commandEmpty,
  commandGroup,
  commandGroupHeading,
  commandInput,
  commandInputWrapper,
  commandItem,
  commandList,
} from "../dist/command.js";
import {
  dialogBackdrop,
  dialogClose,
  dialogContent,
  dialogDescription,
  dialogFooter,
  dialogHeader,
  dialogTitle,
} from "../dist/dialog.js";
import {
  drawerBackdrop,
  drawerContent,
  drawerDescription,
  drawerHandle,
  drawerHeader,
  drawerTitle,
} from "../dist/drawer.js";
import {
  inputOtp,
  inputOtpGroup,
  inputOtpSeparator,
  inputOtpSlot,
} from "../dist/input-otp.js";
import { menuContent, menuItem, menuSeparator } from "../dist/menu.js";
import {
  pagination,
  paginationContent,
  paginationItem,
  paginationLink,
} from "../dist/pagination.js";
import {
  popoverContent,
  popoverDescription,
  popoverTitle,
} from "../dist/popover.js";
import {
  progress,
  progressIndicator,
  progressLabel,
  progressTrack,
  progressValue,
} from "../dist/progress.js";
import { radio, radioGroup, radioIndicator } from "../dist/radio.js";
import {
  resizableHandle,
  resizableHandleGrip,
  resizablePanel,
  resizablePanelGroup,
} from "../dist/resizable.js";
import {
  scrollArea,
  scrollAreaScrollbar,
  scrollAreaThumb,
  scrollAreaViewport,
} from "../dist/scroll-area.js";
import {
  segmentedControl,
  segmentedControlItem,
} from "../dist/segmented-control.js";
import {
  selectContent,
  selectItem,
  selectTrigger,
  selectValue,
} from "../dist/select.js";
import { switchRoot, switchThumb } from "../dist/switch.js";
import { theme, themeStyle } from "../dist/themes.stylex.js";
import {
  toast,
  toastAction,
  toastClose,
  toastDescription,
  toastRegion,
  toastTitle,
} from "../dist/toast.js";
import { toggle } from "../dist/toggle.js";
import { tooltipContent } from "../dist/tooltip.js";

const StyledAppearance = () => (
  <section
    class={theme("dark")}
    style={themeStyle({
      colors: {
        primary: "oklch(0.62 0.21 255)",
        ring: "oklch(0.62 0.21 255)",
      },
    })}
  >
    <SegmentedControl
      aria-label="Appearance"
      defaultValue="system"
      class={segmentedControl()}
    >
      <SegmentedControlItem
        value="system"
        class={(state) => segmentedControlItem({ checked: state.checked })}
      >
        System
      </SegmentedControlItem>
      <SegmentedControlItem
        value="dark"
        class={(state) => segmentedControlItem({ checked: state.checked })}
      >
        Dark
      </SegmentedControlItem>
    </SegmentedControl>
    <Button class={button({ size: "sm", variant: "outline" })}>Reset</Button>
  </section>
);

const StyledFormControls = () => (
  <div class={theme("light")}>
    <Checkbox
      aria-label="Accept terms"
      defaultChecked={false}
      class={(state) =>
        checkbox({
          checked: state.checked,
          indeterminate: state.indeterminate,
        })
      }
    >
      <CheckboxIndicator
        keepMounted
        class={(state) => checkboxIndicator({ checked: state.checked })}
      >
        ✓
      </CheckboxIndicator>
    </Checkbox>

    <Switch
      aria-label="Dark mode"
      defaultChecked={false}
      class={(state) => switchRoot({ checked: state.checked })}
    >
      <SwitchThumb class={(state) => switchThumb({ checked: state.checked })} />
    </Switch>

    <RadioGroup aria-label="Plan" defaultValue="free" class={radioGroup()}>
      <Radio
        aria-label="Free"
        value="free"
        class={(state) => radio({ checked: state.checked })}
      >
        <RadioIndicator
          keepMounted
          class={(state) => radioIndicator({ checked: state.checked })}
        />
      </Radio>
      <Radio
        aria-label="Pro"
        value="pro"
        class={(state) => radio({ checked: state.checked })}
      >
        <RadioIndicator
          keepMounted
          class={(state) => radioIndicator({ checked: state.checked })}
        />
      </Radio>
    </RadioGroup>

    <Toggle
      aria-label="Bold"
      defaultPressed={false}
      class={(state) => toggle({ pressed: state.pressed, variant: "outline" })}
    >
      B
    </Toggle>

    <Select defaultValue="ts">
      <SelectTrigger aria-label="Language" class={selectTrigger()}>
        <SelectValue class={selectValue()} />
      </SelectTrigger>
      <SelectContent class={selectContent()}>
        <SelectList>
          <SelectItem
            value="ts"
            class={(state) =>
              selectItem({
                highlighted: state.highlighted,
                selected: state.selected,
              })
            }
          >
            TypeScript
          </SelectItem>
          <SelectItem
            value="rs"
            class={(state) =>
              selectItem({
                highlighted: state.highlighted,
                selected: state.selected,
              })
            }
          >
            Rust
          </SelectItem>
        </SelectList>
      </SelectContent>
    </Select>
  </div>
);

const StyledDisplayControls = () => (
  <div class={theme("dark")}>
    <Progress value={60} max={100} class={progress()}>
      <ProgressLabel class={progressLabel()}>Uploading</ProgressLabel>
      <ProgressValue class={progressValue()} />
      <ProgressTrack class={progressTrack()}>
        <ProgressIndicator class={progressIndicator()} />
      </ProgressTrack>
    </Progress>

    <Avatar class={avatar({ size: "lg" })}>
      <AvatarFallback class={avatarFallback()}>CX</AvatarFallback>
    </Avatar>

    <ScrollArea class={scrollArea()}>
      <ScrollAreaViewport class={scrollAreaViewport()}>
        <div>Scrollable item</div>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar
        orientation="vertical"
        class={scrollAreaScrollbar({ orientation: "vertical" })}
      >
        <ScrollAreaThumb class={scrollAreaThumb()} />
      </ScrollAreaScrollbar>
    </ScrollArea>
  </div>
);

const StyledOverlays = () => (
  <div class={theme("light")}>
    <Dialog defaultOpen={false}>
      <DialogTrigger class={button({ variant: "outline" })}>
        Open Dialog
      </DialogTrigger>
      <DialogBackdrop class={dialogBackdrop()} />
      <DialogContent class={dialogContent({ size: "sm" })}>
        <div class={dialogHeader()}>
          <DialogTitle class={dialogTitle()}>Confirm action</DialogTitle>
          <DialogDescription class={dialogDescription()}>
            This action cannot be undone.
          </DialogDescription>
        </div>
        <div class={dialogFooter()}>
          <DialogClose class={dialogClose()}>×</DialogClose>
        </div>
      </DialogContent>
    </Dialog>

    <Popover defaultOpen={true}>
      <PopoverTrigger class={button({ size: "sm", variant: "ghost" })}>
        Details
      </PopoverTrigger>
      <PopoverContent class={popoverContent()}>
        <PopoverTitle class={popoverTitle()}>Popover heading</PopoverTitle>
        <PopoverDescription class={popoverDescription()}>
          Popover body copy.
        </PopoverDescription>
      </PopoverContent>
    </Popover>

    <Tooltip defaultOpen={true}>
      <TooltipTrigger class={button({ size: "sm" })}>Hover me</TooltipTrigger>
      <TooltipContent class={tooltipContent()}>Helpful tip</TooltipContent>
    </Tooltip>
  </div>
);

const StyledNavigation = () => (
  <div class={theme("dark")}>
    <Accordion defaultValue={["faq-1"]} class={accordion()}>
      <AccordionItem value="faq-1" class={accordionItem()}>
        <AccordionHeader class={accordionHeader()}>
          <AccordionTrigger
            class={(state) => accordionTrigger({ open: state.open })}
          >
            What is coatx?
          </AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel class={accordionContent()}>
          shadcn/ui ported to StyleX.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="faq-2" class={accordionItem()}>
        <AccordionHeader class={accordionHeader()}>
          <AccordionTrigger
            class={(state) => accordionTrigger({ open: state.open })}
          >
            Zero compiler?
          </AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel class={accordionContent()}>
          Yes, via coatx/styles.css.
        </AccordionPanel>
      </AccordionItem>
    </Accordion>

    <Menu defaultOpen={true}>
      <MenuTrigger class={button({ variant: "outline" })}>Actions</MenuTrigger>
      <MenuContent class={menuContent()}>
        <MenuItem
          class={(state) => menuItem({ highlighted: state.highlighted })}
        >
          Duplicate
        </MenuItem>
        <MenuSeparator class={menuSeparator()} />
        <MenuItem
          class={(state) =>
            menuItem({ destructive: true, highlighted: state.highlighted })
          }
        >
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>

    <Command class={command()}>
      <div class={commandInputWrapper()}>
        <CommandInput aria-label="Search commands" class={commandInput()} />
      </div>
      <CommandList class={commandList()}>
        <CommandGroup class={commandGroup()}>
          <CommandGroupLabel class={commandGroupHeading()}>
            Actions
          </CommandGroupLabel>
          <CommandItem
            value="theme"
            class={(state) => commandItem({ highlighted: state.highlighted })}
          >
            Toggle theme
          </CommandItem>
        </CommandGroup>
      </CommandList>
      <CommandEmpty class={commandEmpty()}>No results.</CommandEmpty>
    </Command>

    <Pagination
      aria-label="Pages"
      pageCount={3}
      defaultPage={1}
      class={pagination()}
    >
      <PaginationList class={paginationContent()}>
        <PaginationItem class={paginationItem()}>
          <PaginationLink
            page={1}
            class={(state) => paginationLink({ active: state.current })}
          />
        </PaginationItem>
        <PaginationItem class={paginationItem()}>
          <PaginationLink
            page={2}
            class={(state) => paginationLink({ active: state.current })}
          />
        </PaginationItem>
      </PaginationList>
    </Pagination>
  </div>
);

const StyledExpandedPrimitives = () => (
  <div class={theme("light")}>
    <Collapsible defaultOpen={false} class={collapsible()}>
      <CollapsibleTrigger
        class={(state) => collapsibleTrigger({ open: state.open })}
      >
        Toggle details
      </CollapsibleTrigger>
      <CollapsiblePanel class={collapsibleContent()}>
        Hidden disclosure body
      </CollapsiblePanel>
    </Collapsible>

    <Resizable orientation="horizontal" class={resizablePanelGroup()}>
      <ResizablePanel defaultSize={50} class={resizablePanel()}>
        Pane A
      </ResizablePanel>
      <ResizableHandle
        aria-label="Resize panes"
        class={(state) => resizableHandle({ dragging: state.dragging })}
      >
        <div class={resizableHandleGrip()} />
      </ResizableHandle>
      <ResizablePanel defaultSize={50} class={resizablePanel()}>
        Pane B
      </ResizablePanel>
    </Resizable>

    <OTPInput
      maxLength={4}
      defaultValue="42"
      aria-label="Passcode"
      class={inputOtp()}
    >
      <OTPInputGroup class={inputOtpGroup()}>
        <OTPInputSlot
          index={0}
          class={(state) => inputOtpSlot({ active: state.active })}
        />
        <OTPInputSlot
          index={1}
          class={(state) => inputOtpSlot({ active: state.active })}
        />
      </OTPInputGroup>
      <OTPInputSeparator class={inputOtpSeparator()}>-</OTPInputSeparator>
      <OTPInputGroup class={inputOtpGroup()}>
        <OTPInputSlot
          index={2}
          class={(state) => inputOtpSlot({ active: state.active })}
        />
        <OTPInputSlot
          index={3}
          class={(state) => inputOtpSlot({ active: state.active })}
        />
      </OTPInputGroup>
    </OTPInput>

    <Drawer defaultOpen={true} side="bottom">
      <DrawerTrigger class={button({ size: "sm", variant: "outline" })}>
        Open drawer
      </DrawerTrigger>
      <DrawerBackdrop class={drawerBackdrop()} />
      <DrawerContent class={drawerContent({ direction: "bottom" })}>
        <DrawerHandle aria-label="Drag handle" class={drawerHandle()} />
        <div class={drawerHeader()}>
          <DrawerTitle class={drawerTitle()}>Sheet title</DrawerTitle>
          <DrawerDescription class={drawerDescription()}>
            Mobile bottom drawer copy.
          </DrawerDescription>
        </div>
      </DrawerContent>
    </Drawer>

    <Calendar
      mode="single"
      defaultMonth="2026-12"
      defaultValue="2026-12-12"
      class={calendar()}
    >
      <div class={calendarHeader()}>
        <CalendarPrevious aria-label="Previous" class={calendarNavButton()}>
          ‹
        </CalendarPrevious>
        <CalendarHeading class={calendarHeading()} />
        <CalendarNext aria-label="Next" class={calendarNavButton()}>
          ›
        </CalendarNext>
      </div>
      <CalendarGrid class={calendarGrid()}>
        <CalendarWeekdays>
          {(index: number) => (
            <CalendarWeekday index={index} class={calendarWeekday()} />
          )}
        </CalendarWeekdays>
        <CalendarWeeks>
          {(cell: CalendarGridCell) => (
            <CalendarDay
              value={cell.date}
              class={(s) =>
                calendarDay({
                  outside: s.outside,
                  selected: s.selected,
                  today: s.today,
                })
              }
            />
          )}
        </CalendarWeeks>
      </CalendarGrid>
    </Calendar>
  </div>
);

const StyledLiveToast = () => {
  const toaster = createToaster({ duration: 5000 });

  return (
    <div class={theme("light")}>
      <Button
        class={button({ variant: "outline" })}
        onclick={() =>
          toaster.success("Event created", {
            action: { label: "Undo" },
            description: "Sunday at 9:00 AM",
          })
        }
      >
        Show Toast
      </Button>
      <ToastRegion
        toaster={toaster}
        side="bottom"
        align="end"
        class={(s) => toastRegion({ expanded: s.expanded, stacked: true })}
      >
        {() => (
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
            <ToastTitle class={toastTitle()} />
            <ToastDescription class={toastDescription()} />
            <ToastAction class={toastAction()} />
            <ToastClose class={toastClose()}>×</ToastClose>
          </Toast>
        )}
      </ToastRegion>
    </div>
  );
};

describe("coatx + @ilha/ui-sdk integration", () => {
  test("renders on server and hydrates with state-driven coatx classes", async () => {
    const html = await renderToString(StyledAppearance);
    const darkThemeAttrs = theme("dark");
    expect(html).toContain(darkThemeAttrs);
    expect(html).toContain("oklch(0.62 0.21 255)");

    const ui = render(StyledAppearance, { ssr: true });
    await ui.settled();

    const radios = ui.queryAll<HTMLButtonElement>('[role="radio"]');
    expect(radios.length).toBe(2);

    const checkedClass = segmentedControlItem({ checked: true });
    const uncheckedClass = segmentedControlItem({ checked: false });
    expect(radios[0]?.getAttribute("class")).toBe(checkedClass);
    expect(radios[1]?.getAttribute("class")).toBe(uncheckedClass);

    radios[1]?.click();
    await ui.settled();
    expect(radios[0]?.getAttribute("class")).toBe(uncheckedClass);
    expect(radios[1]?.getAttribute("class")).toBe(checkedClass);

    ui.unmount();
  });

  test("hydrates checkbox, switch, radio, toggle, and select with reactive coatx state classes", async () => {
    const html = await renderToString(StyledFormControls);
    expect(html).toContain(checkbox({ checked: false }));
    expect(html).toContain(switchRoot({ checked: false }));

    const ui = render(StyledFormControls, { ssr: true });
    await ui.settled();

    const cb = ui.query<HTMLButtonElement>('[role="checkbox"]');
    expect(cb?.getAttribute("class")).toBe(checkbox({ checked: false }));
    cb?.click();
    await ui.settled();
    expect(cb?.getAttribute("class")).toBe(checkbox({ checked: true }));

    const sw = ui.query<HTMLButtonElement>('[role="switch"]');
    expect(sw?.getAttribute("class")).toBe(switchRoot({ checked: false }));
    sw?.click();
    await ui.settled();
    expect(sw?.getAttribute("class")).toBe(switchRoot({ checked: true }));

    const radios = ui.queryAll<HTMLButtonElement>('[role="radio"]');
    const checkedRadioClass = radio({ checked: true });
    expect(radios[0]?.getAttribute("class")).toBe(checkedRadioClass);
    radios[1]?.click();
    await ui.settled();
    expect(radios[1]?.getAttribute("class")).toBe(checkedRadioClass);

    const boldToggle = ui.query<HTMLButtonElement>('button[aria-label="Bold"]');
    expect(boldToggle?.getAttribute("class")).toBe(
      toggle({ pressed: false, variant: "outline" })
    );
    boldToggle?.click();
    await ui.settled();
    expect(boldToggle?.getAttribute("class")).toBe(
      toggle({ pressed: true, variant: "outline" })
    );

    const trigger = ui.query<HTMLButtonElement>(
      'button[aria-label="Language"]'
    );

    expect(trigger?.getAttribute("class")).toBe(selectTrigger());

    ui.unmount();
  });

  test("renders and hydrates progress, avatar, and scroll-area with coatx classes", async () => {
    const html = await renderToString(StyledDisplayControls);
    expect(html).toContain(progressTrack());
    expect(html).toContain(avatar({ size: "lg" }));
    expect(html).toContain(scrollAreaViewport());

    const ui = render(StyledDisplayControls, { ssr: true });
    await ui.settled();

    const bar = ui.query<HTMLDivElement>('[role="progressbar"]');
    expect(bar?.getAttribute("aria-valuenow")).toBe("60");
    expect(bar?.getAttribute("class")).toBe(progress());

    ui.unmount();
  });

  test("renders and hydrates dialog, popover, and tooltip with coatx overlay classes", async () => {
    const html = await renderToString(StyledOverlays);
    expect(html).toContain(popoverContent());
    expect(html).toContain(tooltipContent());

    const ui = render(StyledOverlays, { ssr: true });
    await ui.settled();

    const openBtn = ui.query<HTMLButtonElement>("button");
    openBtn?.click();
    await ui.settled();

    const dialogEl = ui.query<HTMLDivElement>('[role="dialog"]');
    expect(dialogEl?.getAttribute("class")).toBe(dialogContent({ size: "sm" }));

    ui.unmount();
  });

  test("renders and hydrates accordion, menu, command, and pagination with coatx classes", async () => {
    const html = await renderToString(StyledNavigation);
    expect(html).toContain(accordion());
    expect(html).toContain(menuContent());
    expect(html).toContain(command());
    expect(html).toContain(pagination());

    const ui = render(StyledNavigation, { ssr: true });
    await ui.settled();

    const pageLinks = ui.queryAll<HTMLButtonElement>("nav button");
    expect(pageLinks[0]?.getAttribute("class")).toBe(
      paginationLink({ active: true })
    );
    expect(pageLinks[1]?.getAttribute("class")).toBe(
      paginationLink({ active: false })
    );

    pageLinks[1]?.click();
    await ui.settled();
    expect(pageLinks[1]?.getAttribute("class")).toBe(
      paginationLink({ active: true })
    );

    ui.unmount();
  });

  test("renders and hydrates collapsible, resizable, otp-input, and drawer with coatx classes", async () => {
    const html = await renderToString(StyledExpandedPrimitives);
    expect(html).toContain(collapsible());
    expect(html).toContain(resizablePanelGroup());
    expect(html).toContain(inputOtp());
    expect(html).toContain(drawerContent({ direction: "bottom" }));

    const ui = render(StyledExpandedPrimitives, { ssr: true });
    await ui.settled();

    const disclosureBtn = ui.query<HTMLButtonElement>("button");
    expect(disclosureBtn?.getAttribute("class")).toBe(
      collapsibleTrigger({ open: false })
    );

    disclosureBtn?.click();
    await ui.settled();
    expect(disclosureBtn?.getAttribute("class")).toBe(
      collapsibleTrigger({ open: true })
    );

    ui.unmount();
  });

  test("triggers live stacked toasts via @ilha/ui-sdk/toast with coatx classes", async () => {
    const ui = render(StyledLiveToast, { ssr: true });
    await ui.settled();

    const trigger = ui.query<HTMLButtonElement>("button");
    trigger?.click();
    await ui.settled();

    const toastEl = ui.query<HTMLLIElement>("li[data-type='success']");
    expect(toastEl).toBeTruthy();
    expect(toastEl?.textContent).toContain("Event created");
    expect(toastEl?.textContent).toContain("Undo");

    ui.unmount();
  });
});
