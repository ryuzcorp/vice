// Ported from vercel-labs/ui apps/docs/app/sink/tiles/reference.tsx (Apache-2.0). React -> Ilha; styled with coatx + StyleX.
import { Meter, MeterIndicator, MeterTrack } from "@ilha/ui-sdk/meter";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@ilha/ui-sdk/slider";
import { Switch, SwitchThumb } from "@ilha/ui-sdk/switch";
import { Toggle, ToggleGroup } from "@ilha/ui-sdk/toggle";
import { Toolbar, ToolbarSeparator } from "@ilha/ui-sdk/toolbar";
import * as stylex from "@stylexjs/stylex";
import { progressIndicator, progressTrack } from "coatx/progress";
import { separator } from "coatx/separator";
import { sliderRange, sliderThumb, sliderTrack } from "coatx/slider";
import { switchRoot, switchThumb } from "coatx/switch";
import { toggle, toggleGroup } from "coatx/toggle";
import { colors as coatxColors, radii, shadows } from "coatx/tokens.stylex";
import { atom } from "ilha";

import {
  BluetoothIcon,
  SpeakerHighIcon,
  SpeakerLowIcon,
  TextAlignCenterIcon,
  TextAlignLeftIcon,
  TextAlignRightIcon,
  TextBIcon,
  TextItalicIcon,
  TextUnderlineIcon,
  WifiHighIcon,
} from "../icons";
import { fonts } from "../tokens.stylex.ts";
import type { Tile } from "../types";

const styles = stylex.create({
  radios: {
    backgroundColor: coatxColors.muted,
    borderColor: coatxColors.border,
    borderRadius: radii.xl,
    borderStyle: "solid",
    borderWidth: 1,
    maxWidth: 260,
    paddingBlock: 4,
    paddingInline: 4,
    width: "100%",
  },
  radio: {
    alignItems: "center",
    borderRadius: radii.lg,
    cursor: "pointer",
    display: "flex",
    gap: 12,
    paddingBlock: 10,
    paddingInline: 12,
  },
  radioDivider: {
    borderTopColor: coatxColors.border,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderTopStyle: "solid",
    borderTopWidth: 1,
  },
  radioIcon: {
    backgroundColor: "oklch(0.6 0.16 250)",
    borderRadius: radii.md,
    color: "white",
    display: "grid",
    flexShrink: 0,
    height: 30,
    placeItems: "center",
    width: 30,
  },
  radioIconAlt: {
    backgroundColor: "oklch(0.55 0.17 265)",
  },
  radioText: {
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    fontWeight: 500,
    gap: 2,
    lineHeight: 1.3,
    minWidth: 0,
  },
  radioDetail: {
    color: coatxColors.mutedForeground,
    fontSize: 12,
    fontWeight: 400,
  },

  storage: {
    maxWidth: 240,
    width: "100%",
  },
  storageLead: {
    color: "var(--tile-ink-2)",
    fontSize: 15,
    marginBlock: 0,
  },
  storageNumber: {
    fontFamily: fonts.serif,
    fontSize: 64,
    fontWeight: 400,
    letterSpacing: "-0.02em",
    lineHeight: 1,
    marginBlock: 0,
    whiteSpace: "nowrap",
  },
  storageUnit: {
    color: "var(--tile-ink-2)",
    fontSize: 28,
  },
  meter: {
    marginTop: 16,
  },
  storageOf: {
    color: "var(--tile-ink-3)",
    fontSize: 13,
    marginBottom: 0,
    marginTop: 8,
  },

  volume: {
    maxWidth: 240,
    textAlign: "center",
    width: "100%",
  },
  sliderRow: {
    alignItems: "center",
    color: "var(--tile-ink-3)",
    display: "flex",
    gap: 12,
  },
  sliderControl: {
    cursor: "pointer",
    flexGrow: 1,
    paddingBlock: 10,
  },
  sliderThumbDragging: {
    transform: "scale(1.18)",
  },
  volumeValue: {
    fontFamily: fonts.serif,
    fontSize: 44,
    fontVariantNumeric: "tabular-nums",
    fontWeight: 400,
    lineHeight: 1,
    marginBottom: 0,
    marginTop: 14,
  },

  format: {
    alignItems: "center",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    width: "100%",
  },
  toolbar: {
    alignItems: "center",
    backgroundColor: coatxColors.card,
    borderColor: coatxColors.border,
    borderRadius: radii.lg,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: shadows.sm,
    display: "inline-flex",
    gap: 4,
    paddingBlock: 4,
    paddingInline: 4,
  },
  toolbarSep: {
    height: 20,
    marginInline: 2,
  },
  sample: {
    fontFamily: fonts.serif,
    fontSize: 26,
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: 1.15,
    marginBlock: 0,
    maxWidth: 260,
    textDecoration: "none",
    width: "100%",
  },
  sampleBold: { fontWeight: 600 },
  sampleItalic: { fontStyle: "italic" },
  sampleUnderline: { textDecoration: "underline" },
  alignLeft: { textAlign: "left" },
  alignCenter: { textAlign: "center" },
  alignRight: { textAlign: "right" },
});

function Radios() {
  const rows = [
    { label: "Wi-Fi", detail: "Studio 5G", icon: WifiHighIcon, on: true },
    {
      label: "Bluetooth",
      detail: "AirPods Pro",
      icon: BluetoothIcon,
      on: false,
    },
  ];

  return (
    <div {...stylex.attrs(styles.radios)}>
      {rows.map(({ label, detail, icon: Icon, on }, index) => (
        <label key={label} {...stylex.attrs(styles.radio, index > 0 && styles.radioDivider)}>
          <span {...stylex.attrs(styles.radioIcon, index > 0 && styles.radioIconAlt)}>
            <Icon weight="fill" size={16} />
          </span>
          <span {...stylex.attrs(styles.radioText)}>
            <span>{label}</span>
            <span {...stylex.attrs(styles.radioDetail)}>{detail}</span>
          </span>
          <Switch defaultChecked={on} class={(state) => switchRoot({ checked: state.checked })}>
            <SwitchThumb class={(state) => switchThumb({ checked: state.checked })} />
          </Switch>
        </label>
      ))}
    </div>
  );
}

function Storage() {
  return (
    <div {...stylex.attrs(styles.storage)}>
      <p {...stylex.attrs(styles.storageLead)}>Using</p>
      <p {...stylex.attrs(styles.storageNumber)}>
        14.2<span {...stylex.attrs(styles.storageUnit)}> GB</span>
      </p>
      <Meter value={71} aria-label="Storage used" {...stylex.attrs(styles.meter)}>
        <MeterTrack class={progressTrack()}>
          <MeterIndicator class={progressIndicator()} />
        </MeterTrack>
      </Meter>
      <p {...stylex.attrs(styles.storageOf)}>of 20 GB on your plan</p>
    </div>
  );
}

function Volume() {
  const volume = atom(64);

  return (
    <div {...stylex.attrs(styles.volume)}>
      <Slider
        value={volume()}
        onValueChange={(value) => volume.set(value as number)}
        {...stylex.attrs(styles.sliderRow)}
      >
        <SpeakerLowIcon weight="fill" size={16} aria-hidden />
        <SliderControl {...stylex.attrs(styles.sliderControl)}>
          <SliderTrack class={sliderTrack()}>
            <SliderIndicator class={sliderRange()} />
            <SliderThumb
              aria-label="Volume"
              class={(state) =>
                sliderThumb({
                  class: state.dragging
                    ? stylex.attrs(styles.sliderThumbDragging).class
                    : undefined,
                })
              }
            />
          </SliderTrack>
        </SliderControl>
        <SpeakerHighIcon weight="fill" size={16} aria-hidden />
      </Slider>
      <p {...stylex.attrs(styles.volumeValue)}>{volume()}%</p>
    </div>
  );
}

function Formatting() {
  const marks = atom<string[]>(["bold"]);
  const align = atom<string[]>(["left"]);
  const isBold = marks().includes("bold");
  const isItalic = marks().includes("italic");
  const isUnderline = marks().includes("underline");
  const alignment = align()[0] ?? "left";

  return (
    <div {...stylex.attrs(styles.format)}>
      <Toolbar aria-label="Formatting" {...stylex.attrs(styles.toolbar)}>
        <ToggleGroup
          multiple
          aria-label="Text style"
          value={marks()}
          onValueChange={(value) => marks.set(value)}
          class={toggleGroup()}
        >
          <Toggle
            value="bold"
            aria-label="Bold"
            class={(state) => toggle({ pressed: state.pressed, size: "sm" })}
          >
            <TextBIcon weight="bold" size={16} />
          </Toggle>
          <Toggle
            value="italic"
            aria-label="Italic"
            class={(state) => toggle({ pressed: state.pressed, size: "sm" })}
          >
            <TextItalicIcon weight="bold" size={16} />
          </Toggle>
          <Toggle
            value="underline"
            aria-label="Underline"
            class={(state) => toggle({ pressed: state.pressed, size: "sm" })}
          >
            <TextUnderlineIcon weight="bold" size={16} />
          </Toggle>
        </ToggleGroup>
        <ToolbarSeparator
          class={separator({
            class: stylex.attrs(styles.toolbarSep).class,
            orientation: "vertical",
          })}
        />
        <ToggleGroup
          aria-label="Alignment"
          value={align()}
          deselectable={false}
          onValueChange={(value) => align.set(value)}
          class={toggleGroup()}
        >
          <Toggle
            value="left"
            aria-label="Align left"
            class={(state) => toggle({ pressed: state.pressed, size: "sm" })}
          >
            <TextAlignLeftIcon weight="bold" size={16} />
          </Toggle>
          <Toggle
            value="center"
            aria-label="Align center"
            class={(state) => toggle({ pressed: state.pressed, size: "sm" })}
          >
            <TextAlignCenterIcon weight="bold" size={16} />
          </Toggle>
          <Toggle
            value="right"
            aria-label="Align right"
            class={(state) => toggle({ pressed: state.pressed, size: "sm" })}
          >
            <TextAlignRightIcon weight="bold" size={16} />
          </Toggle>
        </ToggleGroup>
      </Toolbar>
      <p
        {...stylex.attrs(
          styles.sample,
          isBold && styles.sampleBold,
          isItalic && styles.sampleItalic,
          isUnderline && styles.sampleUnderline,
          alignment === "left" && styles.alignLeft,
          alignment === "center" && styles.alignCenter,
          alignment === "right" && styles.alignRight,
        )}
      >
        The quick brown fox
      </p>
    </div>
  );
}

export const tiles: Tile[] = [
  {
    id: "reference-switches",
    title: "Stay connected.",
    blurb: "CoatX switches that slide and submit.",
    Demo: Radios,
  },
  {
    id: "reference-storage",
    title: "Know your quota.",
    blurb: "A meter styled with coatx progress tracks.",
    tone: "butter",
    Demo: Storage,
  },
  {
    id: "reference-volume",
    title: "Turn it up.",
    blurb: "Drag, click or use the arrows.",
    tone: "ink",
    Demo: Volume,
  },
  {
    id: "reference-format",
    title: "One tab stop.",
    blurb: "Two coatx toggle groups inside a toolbar.",
    tone: "paper",
    Demo: Formatting,
  },
];
