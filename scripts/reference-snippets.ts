/** Hand-written Ilha examples for `reference/ui-sdk/*`.
 *
 * The generator (`scripts/build-reference.ts`) reads this file and drops each
 * snippet into its page. Snippets are real code: `build-reference.test.ts`
 * typechecks every one of them against the installed template packages, so
 * keep them minimal, correct, and in sync with the APIs they show.
 *
 * Key: `ui-sdk/<module>` (e.g. `ui-sdk/switch`).
 */

export const SNIPPETS: Record<string, string> = {
  "ui-sdk/accordion": `import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from "@ilha/ui-sdk/accordion";
import { accordion, accordionContent, accordionHeader, accordionItem, accordionTrigger } from "coatx/accordion";

export function DemoAccordion() {
  return (
    <Accordion defaultValue={["a"]} class={accordion()}>
      <AccordionItem value="a" class={accordionItem()}>
        <AccordionHeader class={accordionHeader()}>
          <AccordionTrigger class={accordionTrigger()}>Notifications</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel class={accordionContent()}>Pick what pings you.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="b" class={accordionItem()}>
        <AccordionHeader class={accordionHeader()}>
          <AccordionTrigger class={accordionTrigger()}>Privacy</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel class={accordionContent()}>Control who sees you.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}`,
  "ui-sdk/alert-dialog": `import { AlertDialog, AlertDialogBackdrop, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger } from "@ilha/ui-sdk/alert-dialog";
import { button } from "coatx/button";
import { dialogBackdrop, dialogClose, dialogContent, dialogDescription, dialogTitle } from "coatx/dialog";

export function DemoAlertDialog() {
  return (
    <AlertDialog>
      <AlertDialogTrigger class={button({ variant: "destructive" })}>Delete file</AlertDialogTrigger>
      <AlertDialogBackdrop class={dialogBackdrop()} />
      <AlertDialogContent class={dialogContent()}>
        <AlertDialogTitle class={dialogTitle()}>Delete this file?</AlertDialogTitle>
        <AlertDialogDescription class={dialogDescription()}>
          This cannot be undone.
        </AlertDialogDescription>
        <AlertDialogClose class={button({ variant: "outline" })}>Cancel</AlertDialogClose>
        <AlertDialogClose action={() => console.log("deleted")} class={button({ variant: "destructive" })}>
          Delete
        </AlertDialogClose>
      </AlertDialogContent>
    </AlertDialog>
  );
}`,
  "ui-sdk/autocomplete": `import { Autocomplete, AutocompleteContent, AutocompleteEmpty, AutocompleteInput, AutocompleteItem, AutocompleteList } from "@ilha/ui-sdk/autocomplete";
import { comboboxContent, comboboxEmpty, comboboxInput, comboboxItem, comboboxList } from "coatx/combobox";

export function DemoAutocomplete() {
  return (
    <Autocomplete>
      <AutocompleteInput aria-label="City" placeholder="Type a city" class={comboboxInput()} />
      <AutocompleteContent class={comboboxContent()}>
        <AutocompleteList class={comboboxList()}>
          <AutocompleteItem value="lisbon" class={comboboxItem()}>Lisbon</AutocompleteItem>
          <AutocompleteItem value="porto" class={comboboxItem()}>Porto</AutocompleteItem>
        </AutocompleteList>
        <AutocompleteEmpty class={comboboxEmpty()}>No cities match.</AutocompleteEmpty>
      </AutocompleteContent>
    </Autocomplete>
  );
}`,
  "ui-sdk/avatar": `import { Avatar, AvatarFallback, AvatarImage } from "@ilha/ui-sdk/avatar";
import { avatar, avatarFallback, avatarImage } from "coatx/avatar";

export function DemoAvatar() {
  return (
    <Avatar class={avatar()}>
      <AvatarImage src="/avatar.jpg" alt="Ada" class={avatarImage()} />
      <AvatarFallback class={avatarFallback()}>A</AvatarFallback>
    </Avatar>
  );
}`,
  "ui-sdk/button": `import { Button } from "@ilha/ui-sdk/button";
import { button } from "coatx/button";

export function DemoButton() {
  return (
    <Button pendingAnnouncement="Saving" class={button({ variant: "default" })}>
      Save changes
    </Button>
  );
}`,
  "ui-sdk/calendar": `import { Calendar, CalendarDay, CalendarGrid, CalendarHeading, CalendarNext, CalendarPrevious, CalendarWeekday, CalendarWeekdays, CalendarWeeks, type CalendarGridCell } from "@ilha/ui-sdk/calendar";
import { calendarDay, calendarGrid, calendarHeader, calendarHeading, calendarNavButton, calendarWeekday } from "coatx/calendar";

export function DemoCalendar() {
  return (
    <Calendar defaultValue="2026-12-15" locale="en-US">
      <div class={calendarHeader()}>
        <CalendarPrevious class={calendarNavButton()}>‹</CalendarPrevious>
        <CalendarHeading class={calendarHeading()} />
        <CalendarNext class={calendarNavButton()}>›</CalendarNext>
      </div>
      <CalendarGrid class={calendarGrid()}>
        <CalendarWeekdays>
          {(i: number) => <CalendarWeekday index={i} class={calendarWeekday()} />}
        </CalendarWeekdays>
        <CalendarWeeks>
          {(cell: CalendarGridCell) => (
            <CalendarDay
              value={cell.date}
              class={calendarDay()}
            />
          )}
        </CalendarWeeks>
      </CalendarGrid>
    </Calendar>
  );
}`,
  "ui-sdk/carousel": `import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, CarouselViewport } from "@ilha/ui-sdk/carousel";
import { button } from "coatx/button";
import { carousel, carouselContent, carouselItem, carouselViewport } from "coatx/carousel";

export function DemoCarousel() {
  return (
    <Carousel class={carousel()}>
      <CarouselViewport class={carouselViewport()}>
        <CarouselContent class={carouselContent()}>
          <CarouselItem class={carouselItem()}>Slide one</CarouselItem>
          <CarouselItem class={carouselItem()}>Slide two</CarouselItem>
        </CarouselContent>
      </CarouselViewport>
      <CarouselPrevious class={button({ variant: "outline", size: "icon" })}>‹</CarouselPrevious>
      <CarouselNext class={button({ variant: "outline", size: "icon" })}>›</CarouselNext>
    </Carousel>
  );
}`,
  "ui-sdk/checkbox": `import { Checkbox, CheckboxIndicator } from "@ilha/ui-sdk/checkbox";
import { checkbox, checkboxIndicator } from "coatx/checkbox";

export function DemoCheckbox() {
  return (
    <Checkbox
      aria-label="Email notifications"
      defaultChecked
      class={checkbox()}
    >
      <CheckboxIndicator keepMounted class={checkboxIndicator()}>
        ✓
      </CheckboxIndicator>
    </Checkbox>
  );
}`,
  "ui-sdk/collapsible": `import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ilha/ui-sdk/collapsible";
import { button } from "coatx/button";
import { collapsible, collapsibleContent, collapsibleTrigger } from "coatx/collapsible";

export function DemoCollapsible() {
  return (
    <Collapsible class={collapsible()}>
      <CollapsibleTrigger class={button({ variant: "outline" }) + " " + collapsibleTrigger()}>
        Details
      </CollapsibleTrigger>
      <CollapsiblePanel class={collapsibleContent()}>Hidden until opened.</CollapsiblePanel>
    </Collapsible>
  );
}`,
  "ui-sdk/color-picker": `import { ColorPicker, ColorPickerArea, ColorPickerAreaThumb, ColorPickerSlider, ColorPickerSliderThumb, ColorPickerSwatches, ColorPickerSwatchItem } from "@ilha/ui-sdk/color-picker";
import { button } from "coatx/button";
import { popoverContent } from "coatx/popover";

export function DemoColorPicker() {
  return (
    <ColorPicker defaultValue="#3b82f6" class={popoverContent()}>
      <ColorPickerArea aria-label="Saturation and lightness">
        <ColorPickerAreaThumb />
      </ColorPickerArea>
      <ColorPickerSlider channel="hue" aria-label="Hue">
        <ColorPickerSliderThumb />
      </ColorPickerSlider>
      <ColorPickerSwatches>
        <ColorPickerSwatchItem value="#3b82f6" class={button({ variant: "outline", size: "icon" })} />
        <ColorPickerSwatchItem value="#ef4444" class={button({ variant: "outline", size: "icon" })} />
      </ColorPickerSwatches>
    </ColorPicker>
  );
}`,
  "ui-sdk/combobox": `import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@ilha/ui-sdk/combobox";
import { comboboxContent, comboboxEmpty, comboboxInput, comboboxItem, comboboxList } from "coatx/combobox";

export function DemoCombobox() {
  return (
    <Combobox multiple={false}>
      <ComboboxInput aria-label="Fruit" placeholder="Pick a fruit" class={comboboxInput()} />
      <ComboboxContent class={comboboxContent()}>
        <ComboboxList class={comboboxList()}>
          <ComboboxItem value="apple" class={comboboxItem()}>Apple</ComboboxItem>
          <ComboboxItem value="banana" class={comboboxItem()}>Banana</ComboboxItem>
        </ComboboxList>
        <ComboboxEmpty class={comboboxEmpty()}>No fruit matches.</ComboboxEmpty>
      </ComboboxContent>
    </Combobox>
  );
}`,
  "ui-sdk/command": `import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@ilha/ui-sdk/command";
import { command, commandEmpty, commandInput, commandItem, commandList } from "coatx/command";

export function DemoCommand() {
  return (
    <Command class={command()}>
      <CommandInput placeholder="Type a command" class={commandInput()} />
      <CommandList class={commandList()}>
        <CommandItem value="save" onSelect={() => console.log("save")} class={commandItem()}>Save</CommandItem>
        <CommandItem value="close" onSelect={() => console.log("close")} class={commandItem()}>Close</CommandItem>
      </CommandList>
      <CommandEmpty class={commandEmpty()}>Nothing found.</CommandEmpty>
    </Command>
  );
}`,
  "ui-sdk/date-input": `import { DateInput } from "@ilha/ui-sdk/date-input";
import { input } from "coatx/input";

export function DemoDateInput() {
  return <DateInput name="birthday" aria-label="Birthday" class={input()} />;
}`,
  "ui-sdk/date-picker": `import { DatePicker, DatePickerContent, DatePickerInput, DatePickerTrigger } from "@ilha/ui-sdk/date-picker";
import { button } from "coatx/button";
import { input } from "coatx/input";
import { popoverContent } from "coatx/popover";

export function DemoDatePicker() {
  return (
    <DatePicker locale="en-US" defaultValue="2026-12-15">
      <DatePickerInput aria-label="Event date" class={input({ size: "sm" })} />
      <DatePickerTrigger class={button({ size: "iconSm", variant: "outline" })}>📅</DatePickerTrigger>
      <DatePickerContent class={popoverContent()}>Pick a date.</DatePickerContent>
    </DatePicker>
  );
}`,
  "ui-sdk/dialog": `import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@ilha/ui-sdk/dialog";
import { button } from "coatx/button";
import { dialogBackdrop, dialogContent, dialogDescription, dialogTitle } from "coatx/dialog";

export function DemoDialog() {
  return (
    <Dialog>
      <DialogTrigger class={button({ variant: "outline" })}>Open</DialogTrigger>
      <DialogBackdrop class={dialogBackdrop()} />
      <DialogContent class={dialogContent()}>
        <DialogTitle class={dialogTitle()}>Invite a teammate</DialogTitle>
        <DialogDescription class={dialogDescription()}>
          They get an email with a sign-in link.
        </DialogDescription>
        <DialogClose class={button({ variant: "outline" })}>Close</DialogClose>
      </DialogContent>
    </Dialog>
  );
}`,
  "ui-sdk/drawer": `import { Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from "@ilha/ui-sdk/drawer";
import { button } from "coatx/button";
import { drawerBackdrop, drawerContent, drawerDescription, drawerTitle } from "coatx/drawer";

export function DemoDrawer() {
  return (
    <Drawer side="bottom">
      <DrawerTrigger class={button({ variant: "outline" })}>Filters</DrawerTrigger>
      <DrawerBackdrop class={drawerBackdrop()} />
      <DrawerContent class={drawerContent()}>
        <DrawerTitle class={drawerTitle()}>Filters</DrawerTitle>
        <DrawerDescription class={drawerDescription()}>Narrow the list.</DrawerDescription>
        <DrawerClose class={button({ variant: "outline" })}>Done</DrawerClose>
      </DrawerContent>
    </Drawer>
  );
}`,
  "ui-sdk/field": `import { Field, FieldControl, FieldDescription, FieldError, FieldLabel } from "@ilha/ui-sdk/field";
import { field, fieldDescription, fieldError, fieldLabel } from "coatx/field";
import { input } from "coatx/input";

export function DemoField() {
  return (
    <Field class={field()}>
      <FieldLabel class={fieldLabel()}>Email</FieldLabel>
      <FieldControl name="email" type="email" placeholder="ada@example.com" class={input()} />
      <FieldDescription class={fieldDescription()}>We never share it.</FieldDescription>
      <FieldError class={fieldError()} />
    </Field>
  );
}`,
  "ui-sdk/file-input": `import { FileInput, FileInputList, FileInputTrigger } from "@ilha/ui-sdk/file-input";
import { button } from "coatx/button";

export function DemoFileInput() {
  return (
    <FileInput accept="image/*">
      <FileInputTrigger class={button({ variant: "outline" })}>Choose photo</FileInputTrigger>
      <FileInputList />
    </FileInput>
  );
}`,
  "ui-sdk/hover-card": `import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ilha/ui-sdk/hover-card";
import { hoverCardContent } from "coatx/hover-card";

export function DemoHoverCard() {
  return (
    <HoverCard>
      <HoverCardTrigger href="https://example.com">Example</HoverCardTrigger>
      <HoverCardContent class={hoverCardContent()}>A preview of the linked page.</HoverCardContent>
    </HoverCard>
  );
}`,
  "ui-sdk/image-cropper": `import { ImageCropper, ImageCropperImage, ImageCropperSelection, ImageCropperViewport } from "@ilha/ui-sdk/image-cropper";

export function DemoImageCropper() {
  return (
    <ImageCropper src="/photo.jpg">
      <ImageCropperViewport>
        <ImageCropperImage alt="Photo to crop" />
        <ImageCropperSelection />
      </ImageCropperViewport>
    </ImageCropper>
  );
}`,
  "ui-sdk/input": `import { Input, InputClear, InputGroup } from "@ilha/ui-sdk/input";
import { input, inputAddon, inputGroup } from "coatx/input";

export function DemoInput() {
  return (
    <InputGroup class={inputGroup()}>
      <span class={inputAddon()}>@</span>
      <Input name="handle" placeholder="username" aria-label="Username" class={input()} />
      <InputClear aria-label="Clear" />
    </InputGroup>
  );
}`,
  "ui-sdk/label": `import { Label } from "@ilha/ui-sdk/label";
import { input } from "coatx/input";
import { label } from "coatx/label";
import { Input } from "@ilha/ui-sdk/input";

export function DemoLabel() {
  return (
    <p>
      <Label for="demo-name" class={label()}>Name</Label>
      <Input id="demo-name" name="name" class={input()} />
    </p>
  );
}`,
  "ui-sdk/listbox": `import { Listbox, ListboxItem, ListboxItemIndicator } from "@ilha/ui-sdk/listbox";

export function DemoListbox() {
  return (
    <Listbox multiple={false} defaultValue="a" aria-label="Plan">
      <ListboxItem value="a">
        Hobby <ListboxItemIndicator>✓</ListboxItemIndicator>
      </ListboxItem>
      <ListboxItem value="b">
        Pro <ListboxItemIndicator>✓</ListboxItemIndicator>
      </ListboxItem>
    </Listbox>
  );
}`,
  "ui-sdk/menu": `import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@ilha/ui-sdk/menu";
import { button } from "coatx/button";
import { menuContent, menuItem, menuSeparator } from "coatx/menu";

export function DemoMenu() {
  return (
    <Menu>
      <MenuTrigger class={button({ variant: "outline" })}>Actions</MenuTrigger>
      <MenuContent class={menuContent()}>
        <MenuItem value="edit" onSelect={() => console.log("edit")} class={menuItem()}>Edit</MenuItem>
        <MenuItem value="share" onSelect={() => console.log("share")} class={menuItem()}>Share</MenuItem>
        <MenuSeparator class={menuSeparator()} />
        <MenuItem value="delete" onSelect={() => console.log("delete")} class={menuItem()}>Delete</MenuItem>
      </MenuContent>
    </Menu>
  );
}`,
  "ui-sdk/menubar": `import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ilha/ui-sdk/menu";
import { Menubar } from "@ilha/ui-sdk/menubar";
import { menuContent, menuItem } from "coatx/menu";
import { menubar, menubarTrigger } from "coatx/menu";

export function DemoMenubar() {
  return (
    <Menubar class={menubar()}>
      <Menu>
        <MenuTrigger class={menubarTrigger()}>File</MenuTrigger>
        <MenuContent class={menuContent()}>
          <MenuItem value="new" onSelect={() => console.log("new")} class={menuItem()}>New</MenuItem>
          <MenuItem value="open" onSelect={() => console.log("open")} class={menuItem()}>Open</MenuItem>
        </MenuContent>
      </Menu>
    </Menubar>
  );
}`,
  "ui-sdk/meter": `import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@ilha/ui-sdk/meter";
import { progress, progressIndicator, progressLabel, progressTrack, progressValue } from "coatx/progress";

export function DemoMeter() {
  return (
    <Meter value={0.4} min={0} max={1} class={progress()}>
      <MeterLabel class={progressLabel()}>Storage</MeterLabel>
      <MeterTrack class={progressTrack()}>
        <MeterIndicator class={progressIndicator()} />
      </MeterTrack>
      <MeterValue class={progressValue()} />
    </Meter>
  );
}`,
  "ui-sdk/navigation-menu": `import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@ilha/ui-sdk/navigation-menu";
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
}`,
  "ui-sdk/number-input": `import { NumberInput, NumberInputControl, NumberInputDecrement, NumberInputGroup, NumberInputIncrement } from "@ilha/ui-sdk/number-input";
import { button } from "coatx/button";
import { input } from "coatx/input";

export function DemoNumberInput() {
  return (
    <NumberInput defaultValue={1} min={0} max={10} aria-label="Guests">
      <NumberInputGroup>
        <NumberInputDecrement aria-label="Fewer" class={button({ variant: "outline", size: "iconSm" })}>−</NumberInputDecrement>
        <NumberInputControl class={input({ size: "sm" })} />
        <NumberInputIncrement aria-label="More" class={button({ variant: "outline", size: "iconSm" })}>+</NumberInputIncrement>
      </NumberInputGroup>
    </NumberInput>
  );
}`,
  "ui-sdk/otp-input": `import { OTPInput, OTPInputGroup, OTPInputSlot } from "@ilha/ui-sdk/otp-input";
import { inputOtp, inputOtpGroup, inputOtpSlot } from "coatx/input-otp";

export function DemoOtpInput() {
  return (
    <OTPInput maxLength={6} aria-label="One-time code" class={inputOtp()}>
      <OTPInputGroup class={inputOtpGroup()}>
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <OTPInputSlot key={index} index={index} class={inputOtpSlot()} />
        ))}
      </OTPInputGroup>
    </OTPInput>
  );
}`,
  "ui-sdk/pagination": `import { Pagination, PaginationLink, PaginationList, PaginationNext, PaginationPrevious } from "@ilha/ui-sdk/pagination";
import { pagination, paginationContent, paginationItem, paginationLink } from "coatx/pagination";

export function DemoPagination() {
  return (
    <Pagination page={2} total={10} class={pagination()}>
      <PaginationList class={paginationContent()}>
        <PaginationPrevious class={paginationLink()}>‹</PaginationPrevious>
        <PaginationLink page={2} class={paginationItem() + " " + paginationLink()}>2</PaginationLink>
        <PaginationNext class={paginationLink()}>›</PaginationNext>
      </PaginationList>
    </Pagination>
  );
}`,
  "ui-sdk/password-input": `import { PasswordInput, PasswordInputControl, PasswordInputToggle } from "@ilha/ui-sdk/password-input";
import { button } from "coatx/button";
import { input } from "coatx/input";

export function DemoPasswordInput() {
  return (
    <PasswordInput name="password">
      <PasswordInputControl aria-label="Password" placeholder="••••••••" class={input()} />
      <PasswordInputToggle aria-label="Show password" class={button({ variant: "ghost", size: "sm" })}>Show</PasswordInputToggle>
    </PasswordInput>
  );
}`,
  "ui-sdk/popover": `import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@ilha/ui-sdk/popover";
import { button } from "coatx/button";
import { popoverContent, popoverDescription, popoverTitle } from "coatx/popover";

export function DemoPopover() {
  return (
    <Popover>
      <PopoverTrigger class={button({ variant: "outline" })}>Details</PopoverTrigger>
      <PopoverContent class={popoverContent()}>
        <PopoverTitle class={popoverTitle()}>About this row</PopoverTitle>
        <PopoverDescription class={popoverDescription()}>Synced two minutes ago.</PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}`,
  "ui-sdk/progress": `import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from "@ilha/ui-sdk/progress";
import { progress, progressIndicator, progressLabel, progressTrack, progressValue } from "coatx/progress";

export function DemoProgress() {
  return (
    <Progress value={60} max={100} class={progress()}>
      <ProgressLabel class={progressLabel()}>Uploading</ProgressLabel>
      <ProgressTrack class={progressTrack()}>
        <ProgressIndicator class={progressIndicator()} />
      </ProgressTrack>
      <ProgressValue class={progressValue()} />
    </Progress>
  );
}`,
  "ui-sdk/radio": `import { Radio, RadioGroup, RadioIndicator } from "@ilha/ui-sdk/radio";
import { radio, radioGroup, radioIndicator } from "coatx/radio";

export function DemoRadio() {
  return (
    <RadioGroup defaultValue="hobby" aria-label="Plan" class={radioGroup()}>
      <Radio value="hobby" class={radio()}>
        <RadioIndicator class={radioIndicator()} />
        Hobby
      </Radio>
      <Radio value="pro" class={radio()}>
        <RadioIndicator class={radioIndicator()} />
        Pro
      </Radio>
    </RadioGroup>
  );
}`,
  "ui-sdk/rating": `import { Rating, RatingItem } from "@ilha/ui-sdk/rating";

export function DemoRating() {
  return (
    <Rating defaultValue={3} max={5} aria-label="Rate this">
      {[0, 1, 2, 3, 4].map((index) => (
        <RatingItem key={index}>★</RatingItem>
      ))}
    </Rating>
  );
}`,
  "ui-sdk/resizable": `import { Resizable, ResizableHandle, ResizablePanel } from "@ilha/ui-sdk/resizable";
import { resizableHandle, resizablePanel, resizablePanelGroup } from "coatx/resizable";

export function DemoResizable() {
  return (
    <Resizable class={resizablePanelGroup()}>
      <ResizablePanel defaultSize={50} class={resizablePanel()}>Sidebar</ResizablePanel>
      <ResizableHandle aria-label="Resize" class={resizableHandle()} />
      <ResizablePanel defaultSize={50} class={resizablePanel()}>Main</ResizablePanel>
    </Resizable>
  );
}`,
  "ui-sdk/scroll-area": `import { ScrollArea, ScrollAreaContent, ScrollAreaScrollbar, ScrollAreaThumb, ScrollAreaViewport } from "@ilha/ui-sdk/scroll-area";
import { scrollArea, scrollAreaScrollbar, scrollAreaThumb, scrollAreaViewport } from "coatx/scroll-area";

export function DemoScrollArea() {
  return (
    <ScrollArea class={scrollArea()}>
      <ScrollAreaViewport class={scrollAreaViewport()}>
        <ScrollAreaContent>Tall content goes here.</ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar orientation="vertical" class={scrollAreaScrollbar()}>
        <ScrollAreaThumb class={scrollAreaThumb()} />
      </ScrollAreaScrollbar>
    </ScrollArea>
  );
}`,
  "ui-sdk/segmented-control": `import { SegmentedControl, SegmentedControlItem } from "@ilha/ui-sdk/segmented-control";
import { segmentedControl, segmentedControlItem } from "coatx/segmented-control";

export function DemoSegmentedControl() {
  return (
    <SegmentedControl defaultValue="light" aria-label="Theme">
      {(["light", "dark"] as const).map((value) => (
        <SegmentedControlItem
          key={value}
          value={value}
          class={segmentedControlItem()}
        >
          {value}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  );
}`,
  "ui-sdk/select": `import { Select, SelectContent, SelectItem, SelectList, SelectTrigger, SelectValue } from "@ilha/ui-sdk/select";
import { selectContent, selectItem, selectTrigger, selectValue } from "coatx/select";

export function DemoSelect() {
  return (
    <Select multiple={false} defaultValue="apple">
      <SelectTrigger aria-label="Fruit" class={selectTrigger()}>
        <SelectValue class={selectValue()} />
      </SelectTrigger>
      <SelectContent class={selectContent()}>
        <SelectList>
          <SelectItem value="apple" class={selectItem()}>Apple</SelectItem>
          <SelectItem value="banana" class={selectItem()}>Banana</SelectItem>
        </SelectList>
      </SelectContent>
    </Select>
  );
}`,
  "ui-sdk/separator": `import { Separator } from "@ilha/ui-sdk/separator";
import { separator } from "coatx/separator";

export function DemoSeparator() {
  return <Separator class={separator()} />;
}`,
  "ui-sdk/slider": `import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from "@ilha/ui-sdk/slider";
import { slider, sliderRange, sliderThumb, sliderTrack } from "coatx/slider";

export function DemoSlider() {
  return (
    <Slider defaultValue={50} min={0} max={100} aria-label="Volume" class={slider()}>
      <SliderControl>
        <SliderTrack class={sliderTrack()}>
          <SliderIndicator class={sliderRange()} />
        </SliderTrack>
        <SliderThumb aria-label="Volume" class={sliderThumb()} />
      </SliderControl>
    </Slider>
  );
}`,
  "ui-sdk/switch": `import { Switch, SwitchThumb } from "@ilha/ui-sdk/switch";
import { switchRoot, switchThumb } from "coatx/switch";

export function DemoSwitch() {
  return (
    <Switch aria-label="Alerts" class={switchRoot()}>
      <SwitchThumb class={switchThumb()} />
    </Switch>
  );
}`,
  "ui-sdk/tabs": `import { Tabs, TabsList, TabsPanel, TabsTab } from "@ilha/ui-sdk/tabs";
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
}`,
  "ui-sdk/textarea": `import { Textarea } from "@ilha/ui-sdk/textarea";
import { textarea } from "coatx/textarea";

export function DemoTextarea() {
  return <Textarea name="bio" rows={3} placeholder="Tell us about yourself" aria-label="Bio" class={textarea()} />;
}`,
  "ui-sdk/time-input": `import { TimeInput } from "@ilha/ui-sdk/time-input";
import { input } from "coatx/input";

export function DemoTimeInput() {
  return <TimeInput name="alarm" aria-label="Alarm time" class={input()} />;
}`,
  "ui-sdk/timeline": `import { Timeline, TimelineDescription, TimelineItem, TimelineMarker, TimelineTime, TimelineTitle } from "@ilha/ui-sdk/timeline";

export function DemoTimeline() {
  return (
    <Timeline>
      <TimelineItem>
        <TimelineMarker />
        <TimelineTime datetime="2026-12-20">Dec 20</TimelineTime>
        <TimelineTitle>Shipped</TimelineTitle>
        <TimelineDescription>First release went out.</TimelineDescription>
      </TimelineItem>
    </Timeline>
  );
}`,
  "ui-sdk/toast": `import { ToastRegion, createToaster } from "@ilha/ui-sdk/toast";
import { Button } from "@ilha/ui-sdk/button";
import { button } from "coatx/button";
import { toastRegion } from "coatx/toast";

const toaster = createToaster();

export function DemoToast() {
  return (
    <>
      <Button class={button({ variant: "outline" })} onclick={() => void toaster("Saved")}>Save</Button>
      <ToastRegion toaster={toaster} class={toastRegion()} />
    </>
  );
}`,
  "ui-sdk/toggle": `import { Toggle } from "@ilha/ui-sdk/toggle";
import { toggle } from "coatx/toggle";

export function DemoToggle() {
  return (
    <Toggle aria-label="Bold" defaultPressed={false} class={toggle()}>
      B
    </Toggle>
  );
}`,
  "ui-sdk/token-input": `import { TokenInput, TokenInputEditor } from "@ilha/ui-sdk/token-input";
import { input } from "coatx/input";

export function DemoTokenInput() {
  return (
    <TokenInput defaultValue={["ada@example.com"]} aria-label="Recipients">
      <TokenInputEditor placeholder="Add recipient" class={input()} />
    </TokenInput>
  );
}`,
  "ui-sdk/toolbar": `import { Button } from "@ilha/ui-sdk/button";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@ilha/ui-sdk/toolbar";
import { button } from "coatx/button";
import { buttonGroup, buttonGroupSeparator } from "coatx/button-group";

export function DemoToolbar() {
  return (
    <Toolbar aria-label="Editor" class={buttonGroup()}>
      <ToolbarGroup aria-label="Style">
        <ToolbarButton aria-label="Bold" class={button({ variant: "ghost", size: "iconSm" })}>B</ToolbarButton>
        <ToolbarButton aria-label="Italic" class={button({ variant: "ghost", size: "iconSm" })}>I</ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator class={buttonGroupSeparator()} />
      <Button class={button({ variant: "ghost", size: "sm" })}>Publish</Button>
    </Toolbar>
  );
}`,
  "ui-sdk/tooltip": `import { Tooltip, TooltipContent, TooltipTrigger } from "@ilha/ui-sdk/tooltip";
import { button } from "coatx/button";
import { tooltipContent } from "coatx/tooltip";

export function DemoTooltip() {
  return (
    <Tooltip>
      <TooltipTrigger class={button({ variant: "outline", size: "icon" })}>?</TooltipTrigger>
      <TooltipContent class={tooltipContent()}>Keyboard shortcut: ⌘K</TooltipContent>
    </Tooltip>
  );
}`,
  "ui-sdk/tree": `import { Tree, TreeGroup, TreeItem, TreeItemLabel } from "@ilha/ui-sdk/tree";

export function DemoTree() {
  return (
    <Tree defaultExpanded={["src"]} aria-label="Files">
      <TreeItem value="src">
        <TreeItemLabel>src</TreeItemLabel>
        <TreeGroup>
          <TreeItem value="src/index.ts">
            <TreeItemLabel>index.ts</TreeItemLabel>
          </TreeItem>
        </TreeGroup>
      </TreeItem>
    </Tree>
  );
}`,
  "ui-sdk/trigger-menu": `import { TriggerMenu, TriggerMenuContent, TriggerMenuEmpty, TriggerMenuInput, TriggerMenuItem, TriggerMenuList } from "@ilha/ui-sdk/trigger-menu";
import { command, commandEmpty, commandInput, commandItem, commandList } from "coatx/command";

export function DemoTriggerMenu() {
  return (
    <TriggerMenu triggers={[{ char: "@", items: ["ada", "grace"] }]}>
      <TriggerMenuInput aria-label="Comment" placeholder="Mention someone with @" class={commandInput()} />
      <TriggerMenuContent class={command()}>
        <TriggerMenuList class={commandList()}>
          <TriggerMenuItem value="ada" class={commandItem()}>Ada</TriggerMenuItem>
          <TriggerMenuItem value="grace" class={commandItem()}>Grace</TriggerMenuItem>
        </TriggerMenuList>
        <TriggerMenuEmpty class={commandEmpty()}>Nobody matches.</TriggerMenuEmpty>
      </TriggerMenuContent>
    </TriggerMenu>
  );
}`,
  "coatx/checkbox": `import { Checkbox, CheckboxIndicator } from "@ilha/ui-sdk/checkbox";
import { checkbox, checkboxIndicator } from "coatx/checkbox";

export const TermsCheckbox = () => (
  <Checkbox
    aria-label="Accept terms"
    class={checkbox()}
  >
    <CheckboxIndicator keepMounted class={checkboxIndicator()}>
      ✓
    </CheckboxIndicator>
  </Checkbox>
)`,
  "coatx/select": `import {
  Select,
  SelectContent,
  SelectItem,
  SelectList,
  SelectTrigger,
  SelectValue,
} from "@ilha/ui-sdk/select";
import { selectContent, selectItem, selectTrigger, selectValue } from "coatx/select";

export const ThemeSelect = () => (
  <Select multiple={false} defaultValue="vega">
    <SelectTrigger aria-label="Theme" class={selectTrigger()}>
      <SelectValue class={selectValue()} />
    </SelectTrigger>
    <SelectContent class={selectContent()}>
      <SelectList>
        <SelectItem
          value="vega"
          class={selectItem()}
        >
          Neutral / Vega
        </SelectItem>
      </SelectList>
    </SelectContent>
  </Select>
)`,
  "ui-sdk/waterfall": `import { Waterfall, WaterfallBar, WaterfallRow, WaterfallRowHeader } from "@ilha/ui-sdk/waterfall";

export function DemoWaterfall() {
  return (
    <Waterfall
      items={[
        { value: "a", label: "Request", start: 0, duration: 120 },
        { value: "b", label: "Query", start: 20, duration: 70 },
      ]}
    >
      <WaterfallRow value="a">
        <WaterfallRowHeader>Request</WaterfallRowHeader>
        <WaterfallBar />
      </WaterfallRow>
      <WaterfallRow value="b">
        <WaterfallRowHeader>Query</WaterfallRowHeader>
        <WaterfallBar />
      </WaterfallRow>
    </Waterfall>
  );
}`,
};
