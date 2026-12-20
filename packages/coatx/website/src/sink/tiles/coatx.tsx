// Interactive coatx catalog tiles styled purely with coatx recipes + StyleX over @ilha/ui-sdk.
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ilha/ui-sdk/accordion";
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
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from "@ilha/ui-sdk/menu";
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
import { Progress, ProgressIndicator, ProgressTrack } from "@ilha/ui-sdk/progress";
import { Radio, RadioGroup, RadioIndicator } from "@ilha/ui-sdk/radio";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectList,
  SelectTrigger,
  SelectValue,
} from "@ilha/ui-sdk/select";
import { Switch, SwitchThumb } from "@ilha/ui-sdk/switch";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ilha/ui-sdk/tabs";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ilha/ui-sdk/tooltip";
import * as stylex from "@stylexjs/stylex";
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
  breadcrumbItem,
  breadcrumbLink,
  breadcrumbList,
  breadcrumbPage,
  breadcrumbSeparator,
} from "coatx/breadcrumb";
import { button } from "coatx/button";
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
import { field, fieldLabel } from "coatx/field";
import { input } from "coatx/input";
import { kbd, kbdGroup } from "coatx/kbd";
import { menuContent, menuItem, menuSeparator, menuShortcut } from "coatx/menu";
import { pagination, paginationContent, paginationItem, paginationLink } from "coatx/pagination";
import { popoverContent, popoverDescription, popoverTitle } from "coatx/popover";
import { progress, progressIndicator, progressTrack } from "coatx/progress";
import { radio, radioGroup, radioIndicator } from "coatx/radio";
import { selectContent, selectItem, selectTrigger, selectValue } from "coatx/select";
import { separator } from "coatx/separator";
import { skeleton } from "coatx/skeleton";
import { switchRoot, switchThumb } from "coatx/switch";
import {
  table,
  tableBody,
  tableCell,
  tableContainer,
  tableHead,
  tableHeader,
  tableRow,
} from "coatx/table";
import { tabs, tabsList, tabsPanel, tabsTab } from "coatx/tabs";
import { toast, toastDescription, toastTitle } from "coatx/toast";
import { colors } from "coatx/tokens.stylex";
import { tooltipContent } from "coatx/tooltip";
import { atom } from "ilha";

import type { Tile } from "../types";

const layout = stylex.create({
  stack: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    width: "100%",
  },
  row: {
    alignItems: "center",
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
  },
  twoCol: {
    alignItems: "start",
    display: "grid",
    gap: 14,
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    width: "100%",
  },
  inlineLabel: {
    alignItems: "center",
    color: colors.foreground,
    cursor: "pointer",
    display: "inline-flex",
    fontSize: "0.8125rem",
    gap: 8,
  },
  mutedText: {
    color: colors.mutedForeground,
    fontSize: "0.8125rem",
    marginBlock: 0,
  },
  skelLine: {
    height: 10,
    width: "72%",
  },
  skelShort: {
    height: 10,
    width: "44%",
  },
  compactList: {
    maxHeight: 112,
  },
  compactTrigger: {
    paddingBlock: "0.5rem",
  },
  compactContent: {
    paddingBottom: "0.5rem",
  },
});

function ButtonsAndBadges() {
  const clicks = atom(0);

  return (
    <div {...stylex.attrs(layout.stack)}>
      <div {...stylex.attrs(layout.row)}>
        <Button
          class={button({ size: "sm", variant: "default" })}
          onclick={() => clicks.update((n) => n + 1)}
        >
          Primary {clicks() > 0 ? `(${clicks()})` : ""}
        </Button>
        <Button class={button({ size: "sm", variant: "secondary" })}>Secondary</Button>
        <Button class={button({ size: "sm", variant: "outline" })}>Outline</Button>
        <Button class={button({ size: "sm", variant: "ghost" })}>Ghost</Button>
        <Button class={button({ size: "sm", variant: "destructive" })}>Delete</Button>
      </div>
      <div class={separator()} />
      <div {...stylex.attrs(layout.row)}>
        <span class={badge()}>Default</span>
        <span class={badge({ variant: "secondary" })}>Secondary</span>
        <span class={badge({ variant: "outline" })}>Outline</span>
        <span class={badge({ variant: "destructive" })}>Alert</span>
        <span class={badge({ variant: "success" })}>Stable</span>
        <span class={badge({ variant: "warning" })}>Beta</span>
        <span class={badge({ variant: "info" })}>New</span>
        <span class={kbdGroup()}>
          <kbd class={kbd()}>⌘</kbd>
          <kbd class={kbd()}>K</kbd>
        </span>
      </div>
    </div>
  );
}

function FormsAndFields() {
  const agreed = atom(true);
  const plan = atom("pro");
  const notify = atom(true);

  return (
    <div {...stylex.attrs(layout.twoCol)}>
      <div {...stylex.attrs(layout.stack)}>
        <div class={field()}>
          <label class={fieldLabel()} for="coatx-email">
            Workspace email
          </label>
          <input
            id="coatx-email"
            type="email"
            placeholder="you@ilha.build"
            class={input({ size: "sm" })}
          />
        </div>
        <div {...stylex.attrs(layout.row)}>
          <Select defaultValue="stylex">
            <SelectTrigger aria-label="Engine" class={selectTrigger({ size: "sm" })}>
              <SelectValue class={selectValue()} />
            </SelectTrigger>
            <SelectContent class={selectContent()}>
              <SelectList>
                <SelectItem
                  value="stylex"
                  class={(state) =>
                    selectItem({
                      highlighted: state.highlighted,
                      selected: state.selected,
                    })
                  }
                >
                  StyleX atomic
                </SelectItem>
                <SelectItem
                  value="zero"
                  class={(state) =>
                    selectItem({
                      highlighted: state.highlighted,
                      selected: state.selected,
                    })
                  }
                >
                  Zero-compiler CSS
                </SelectItem>
              </SelectList>
            </SelectContent>
          </Select>
          <label {...stylex.attrs(layout.inlineLabel)}>
            <Switch
              checked={notify()}
              onCheckedChange={(next) => notify.set(next)}
              class={(state) => switchRoot({ checked: state.checked, size: "sm" })}
            >
              <SwitchThumb class={(state) => switchThumb({ checked: state.checked, size: "sm" })} />
            </Switch>
            Alerts
          </label>
        </div>
      </div>
      <div {...stylex.attrs(layout.stack)}>
        <label {...stylex.attrs(layout.inlineLabel)}>
          <Checkbox
            checked={agreed()}
            onCheckedChange={(next) => agreed.set(next === true)}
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
          Zero global CSS reset
        </label>
        <RadioGroup
          aria-label="Tier"
          value={plan()}
          onValueChange={(next) => next && plan.set(next)}
          class={radioGroup({ orientation: "horizontal" })}
        >
          {(["free", "pro"] as const).map((tier) => (
            <label key={tier} {...stylex.attrs(layout.inlineLabel)}>
              <Radio value={tier} class={(state) => radio({ checked: state.checked })}>
                <RadioIndicator
                  keepMounted
                  class={(state) => radioIndicator({ checked: state.checked })}
                />
              </Radio>
              {tier === "free" ? "Starter" : "Studio"}
            </label>
          ))}
        </RadioGroup>
      </div>
    </div>
  );
}

function TabsShowcase() {
  return (
    <div {...stylex.attrs(layout.stack)}>
      <Tabs defaultValue="zero" class={tabs()}>
        <TabsList class={tabsList()}>
          <TabsTab value="zero" class={(state) => tabsTab({ selected: state.selected })}>
            Zero-compiler
          </TabsTab>
          <TabsTab value="stylex" class={(state) => tabsTab({ selected: state.selected })}>
            StyleX
          </TabsTab>
        </TabsList>
        <TabsPanel value="zero" class={tabsPanel()}>
          <p {...stylex.attrs(layout.mutedText)}>
            Import <code>coatx/styles.css</code> and pass recipe class strings.
          </p>
        </TabsPanel>
        <TabsPanel value="stylex" class={tabsPanel()}>
          <p {...stylex.attrs(layout.mutedText)}>
            Compose <code>buttonStyles</code> with <code>cx()</code> and{" "}
            <code>themeStyle(overrides)</code>.
          </p>
        </TabsPanel>
      </Tabs>
      <Tabs defaultValue="tokens" class={tabs()}>
        <TabsList class={tabsList({ variant: "line" })}>
          <TabsTab
            value="tokens"
            class={(state) => tabsTab({ selected: state.selected, variant: "line" })}
          >
            Tokens
          </TabsTab>
          <TabsTab
            value="themes"
            class={(state) => tabsTab({ selected: state.selected, variant: "line" })}
          >
            Themes
          </TabsTab>
        </TabsList>
        <TabsPanel value="tokens" class={tabsPanel()}>
          <p {...stylex.attrs(layout.mutedText)}>
            Tailwind v4 Neutral / Vega oklch semantic variables.
          </p>
        </TabsPanel>
        <TabsPanel value="themes" class={tabsPanel()}>
          <p {...stylex.attrs(layout.mutedText)}>
            Switch Light, Dark, or any accent live in the header.
          </p>
        </TabsPanel>
      </Tabs>
    </div>
  );
}

function DisplayAndTable() {
  const selectedRow = atom("styles.css");
  const rows = [
    { file: "styles.css", size: "38.6 kB", mode: "Atomic CSS" },
    { file: "tokens.stylex", size: "2.1 kB", mode: "VarGroup" },
    { file: "themes.stylex", size: "3.4 kB", mode: "Light / Dark" },
  ];

  return (
    <div {...stylex.attrs(layout.twoCol)}>
      <div {...stylex.attrs(layout.stack)}>
        <div class={alert()}>
          <p class={alertTitle()}>Dual-mode build</p>
          <p class={alertDescription()}>Same atomic classes with or without a StyleX plugin.</p>
        </div>
        <div {...stylex.attrs(layout.row)}>
          <span class={avatar({ size: "sm" })}>
            <span class={avatarFallback()}>CX</span>
          </span>
          <Avatar class={avatar({ size: "default" })}>
            <AvatarFallback class={avatarFallback()}>SX</AvatarFallback>
          </Avatar>
          <div {...stylex.attrs(layout.stack)} style="flex:1;gap:5px">
            <div class={skeleton({ class: stylex.attrs(layout.skelLine).class })} />
            <div class={skeleton({ class: stylex.attrs(layout.skelShort).class })} />
          </div>
        </div>
        <Progress aria-label="Build progress" value={76} max={100} class={progress()}>
          <ProgressTrack class={progressTrack()}>
            <ProgressIndicator class={progressIndicator()} />
          </ProgressTrack>
        </Progress>
      </div>
      <div class={tableContainer()}>
        <table class={table()}>
          <thead class={tableHeader()}>
            <tr class={tableRow()}>
              <th class={tableHead()}>Artifact</th>
              <th class={tableHead()}>Size</th>
            </tr>
          </thead>
          <tbody class={tableBody()}>
            {rows.map((row) => (
              <tr
                key={row.file}
                class={tableRow({ selected: selectedRow() === row.file })}
                style="cursor:pointer"
                onclick={() => selectedRow.set(row.file)}
              >
                <td class={tableCell()}>{row.file}</td>
                <td class={tableCell()}>{row.size}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OverlaysAndToasts() {
  const notice = atom<"default" | "success" | "destructive">("success");

  return (
    <div {...stylex.attrs(layout.stack)}>
      <div {...stylex.attrs(layout.row)}>
        <Dialog>
          <DialogTrigger class={button({ size: "sm", variant: "outline" })}>Dialog</DialogTrigger>
          <DialogBackdrop class={dialogBackdrop()} />
          <DialogContent class={dialogContent({ size: "sm" })}>
            <div class={dialogHeader()}>
              <DialogTitle class={dialogTitle()}>CoatX Dialog</DialogTitle>
              <DialogDescription class={dialogDescription()}>
                Styled with coatx/dialog and inherits the active theme scope.
              </DialogDescription>
            </div>
            <div class={dialogFooter()}>
              <DialogClose class={button({ size: "sm", variant: "default" })}>Done</DialogClose>
            </div>
            <DialogClose aria-label="Close" class={dialogClose()}>
              ×
            </DialogClose>
          </DialogContent>
        </Dialog>

        <Popover>
          <PopoverTrigger class={button({ size: "sm", variant: "secondary" })}>
            Popover
          </PopoverTrigger>
          <PopoverContent class={popoverContent()}>
            <PopoverTitle class={popoverTitle()}>Scoped tokens</PopoverTitle>
            <PopoverDescription class={popoverDescription()}>
              Popover panels read colors.popover and shadows.md automatically.
            </PopoverDescription>
          </PopoverContent>
        </Popover>

        <Tooltip>
          <TooltipTrigger class={button({ size: "sm", variant: "ghost" })}>
            Hover tip
          </TooltipTrigger>
          <TooltipContent class={tooltipContent()}>Zero global CSS reset</TooltipContent>
        </Tooltip>
      </div>
      <div
        class={toast({ variant: notice() })}
        style="cursor:pointer"
        onclick={() =>
          notice.set(
            notice() === "success"
              ? "destructive"
              : notice() === "destructive"
                ? "default"
                : "success",
          )
        }
      >
        <div>
          <p class={toastTitle()}>
            {notice() === "success"
              ? "Published preview"
              : notice() === "destructive"
                ? "Token conflict"
                : "Build complete"}
          </p>
          <p class={toastDescription()}>Click to cycle coatx toast variants.</p>
        </div>
      </div>
    </div>
  );
}

function NavigationAndMenus() {
  const picked = atom("Duplicate");

  return (
    <div {...stylex.attrs(layout.twoCol)}>
      <div {...stylex.attrs(layout.stack)}>
        <nav aria-label="Breadcrumb" class={breadcrumb()}>
          <ol class={breadcrumbList()}>
            <li class={breadcrumbItem()}>
              <a
                href="#coatx-navigation"
                class={breadcrumbLink()}
                onclick={(e) => e.preventDefault()}
              >
                ilha
              </a>
            </li>
            <li class={breadcrumbSeparator()} aria-hidden="true">
              /
            </li>
            <li class={breadcrumbItem()}>
              <span class={breadcrumbPage()}>coatx</span>
            </li>
          </ol>
        </nav>

        <div {...stylex.attrs(layout.row)}>
          <Menu>
            <MenuTrigger class={button({ size: "sm", variant: "outline" })}>
              Menu · {picked()}
            </MenuTrigger>
            <MenuContent class={menuContent()}>
              <MenuItem
                onSelect={() => picked.set("Duplicate")}
                class={(state) => menuItem({ highlighted: state.highlighted })}
              >
                Duplicate <MenuShortcut class={menuShortcut()}>⌘D</MenuShortcut>
              </MenuItem>
              <MenuSeparator class={menuSeparator()} />
              <MenuItem
                onSelect={() => picked.set("Delete")}
                class={(state) =>
                  menuItem({
                    destructive: true,
                    highlighted: state.highlighted,
                  })
                }
              >
                Delete <MenuShortcut class={menuShortcut()}>⌫</MenuShortcut>
              </MenuItem>
            </MenuContent>
          </Menu>
        </div>

        <Accordion defaultValue={["a"]} class={accordion()}>
          <AccordionItem value="a" class={accordionItem()}>
            <AccordionHeader class={accordionHeader()}>
              <AccordionTrigger
                class={(state) =>
                  accordionTrigger({
                    class: stylex.attrs(layout.compactTrigger).class,
                    open: state.open,
                  })
                }
              >
                Framework neutral?
              </AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel
              class={accordionContent({
                class: stylex.attrs(layout.compactContent).class,
              })}
            >
              Recipes return plain HTML {"{ class, style }"}.
            </AccordionPanel>
          </AccordionItem>
        </Accordion>
      </div>

      <div {...stylex.attrs(layout.stack)}>
        <Command class={command()}>
          <div class={commandInputWrapper()}>
            <CommandInput
              aria-label="Filter coatx commands"
              placeholder="Search recipes..."
              class={commandInput()}
            />
          </div>
          <CommandList
            class={commandList({
              class: stylex.attrs(layout.compactList).class,
            })}
          >
            <CommandGroup class={commandGroup()}>
              <CommandGroupLabel class={commandGroupHeading()}>Recipes</CommandGroupLabel>
              <CommandItem
                value="button"
                class={(state) => commandItem({ highlighted: state.highlighted })}
              >
                coatx/button
              </CommandItem>
              <CommandItem
                value="dialog"
                class={(state) => commandItem({ highlighted: state.highlighted })}
              >
                coatx/dialog
              </CommandItem>
            </CommandGroup>
          </CommandList>
          <CommandEmpty class={commandEmpty()}>No recipe found.</CommandEmpty>
        </Command>

        <Pagination aria-label="CoatX pages" pageCount={3} defaultPage={1} class={pagination()}>
          <PaginationList class={paginationContent()}>
            {[1, 2, 3].map((p) => (
              <PaginationItem key={p} class={paginationItem()}>
                <PaginationLink
                  page={p}
                  class={(state) => paginationLink({ active: state.current })}
                />
              </PaginationItem>
            ))}
          </PaginationList>
        </Pagination>
      </div>
    </div>
  );
}

export const tiles: Tile[] = [
  {
    id: "coatx-buttons",
    title: "Buttons & badges.",
    blurb: "CoatX variants, badges, and keycaps react to the live theme.",
    Demo: ButtonsAndBadges,
  },
  {
    id: "coatx-forms",
    title: "Forms & fields.",
    blurb: "Input, select, switch, checkbox, and radio over @ilha/ui-sdk.",
    size: "wide",
    Demo: FormsAndFields,
  },
  {
    id: "coatx-tabs",
    title: "Pill & line tabs.",
    blurb: "Two shadcn/ui tab styles compiled to atomic StyleX classes.",
    Demo: TabsShowcase,
  },
  {
    id: "coatx-display",
    title: "Display & data.",
    blurb: "Alert, avatar, skeleton pulse, progress, and selectable table.",
    size: "wide",
    Demo: DisplayAndTable,
  },
  {
    id: "coatx-overlays",
    title: "Overlays & toasts.",
    blurb: "Dialog, popover, tooltip, and toast variants in one scope.",
    Demo: OverlaysAndToasts,
  },
  {
    id: "coatx-navigation",
    title: "Menus & navigation.",
    blurb: "Breadcrumb, menu, accordion, command palette, and pagination.",
    size: "wide",
    Demo: NavigationAndMenus,
  },
];
