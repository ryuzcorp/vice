// Ported from vercel-labs/ui apps/docs/app/sink/tiles/bento/tile.tsx (Apache-2.0). React -> Ilha; styled with coatx + StyleX.
import { Toggle } from "@ilha/ui-sdk/toggle";
import * as stylex from "@stylexjs/stylex";
import { alert, alertDescription } from "coatx/alert";
import { colors as coatxColors, radii } from "coatx/tokens.stylex";
import { ErrorBoundary } from "ilha";
import type { JSX } from "ilha/jsx-runtime";

import { fonts } from "./tokens.stylex.ts";
import type { TaggedTile as TileData } from "./types";

const FOCUS_RING = `0 0 0 3px color-mix(in oklab, ${coatxColors.ring} 50%, transparent)`;

const styles = stylex.create({
  copy: {
    paddingBottom: 18,
    paddingInline: 20,
    paddingTop: 0,
  },
  title: {
    color: "var(--tile-ink-2)",
    fontSize: 15,
    lineHeight: 1.35,
    marginBlock: 0,
    textWrap: "pretty",
  },
  titleStrong: {
    color: "var(--tile-ink)",
    fontWeight: 600,
  },
  uses: {
    display: "flex",
    gap: 4,
    marginBottom: 0,
    marginInline: -4,
    marginTop: 7,
    maskImage: "linear-gradient(to right, black calc(100% - 28px), transparent)",
    overflowX: "auto",
    paddingBlock: 3,
    paddingInline: 4,
    scrollbarWidth: "none",
  },
  use: {
    alignItems: "center",
    appearance: "none",
    backgroundColor: "transparent",
    borderColor: {
      default: "color-mix(in oklab, var(--tile-ink) 16%, transparent)",
      ":hover": "color-mix(in oklab, var(--tile-ink) 40%, transparent)",
    },
    borderRadius: radii.sm,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: "none",
      ":focus-visible": FOCUS_RING,
    },
    color: {
      default: "var(--tile-ink-2)",
      ":hover": "var(--tile-ink)",
    },
    cursor: "pointer",
    display: "inline-flex",
    flexShrink: 0,
    fontFamily: fonts.mono,
    fontSize: 11,
    fontWeight: 500,
    height: 22,
    lineHeight: 1,
    outlineStyle: "none",
    paddingInline: 8,
    transitionDuration: "120ms",
    transitionProperty: "background-color, border-color, color, box-shadow",
  },
  usePressed: {
    backgroundColor: "var(--tile-ink)",
    borderColor: "var(--tile-ink)",
    color: "var(--tile-bg)",
  },
});

function Boundary(props: { id: string; children: JSX.Element }) {
  return (
    <ErrorBoundary
      fallback={({ error }) => (
        <div class={alert({ variant: "destructive" })} role="alert">
          <p class={alertDescription()}>
            {props.id} failed: {(error as Error).message}
          </p>
        </div>
      )}
    >
      {props.children}
    </ErrorBoundary>
  );
}

// Picking a tag rerenders every tile's tags, never its demo.
function Stage(props: { id: string; Demo: () => JSX.Element }) {
  const { Demo } = props;

  return (
    <div class="tile-stage">
      <Boundary id={props.id}>
        <Demo />
      </Boundary>
    </div>
  );
}

interface Props {
  tile: TileData;
  hidden: boolean;
  selected: ReadonlySet<string>;
  onToggle: (name: string, pressed: boolean) => void;
}

export function Tile(props: Props) {
  const { tile } = props;

  return (
    <article
      class="tile"
      data-size={tile.size ?? "s"}
      data-tone={tile.tone ?? "white"}
      id={tile.id}
      hidden={props.hidden}
    >
      <Stage id={tile.id} Demo={tile.Demo} />
      <footer {...stylex.attrs(styles.copy)}>
        <p {...stylex.attrs(styles.title)}>
          <strong {...stylex.attrs(styles.titleStrong)}>{tile.title}</strong> {tile.blurb}
        </p>
        <div
          class={["tile-uses", stylex.attrs(styles.uses).class].filter(Boolean).join(" ")}
          aria-label="Uses"
        >
          {tile.uses.map((name) => {
            const pressed = props.selected.has(name);

            return (
              <Toggle
                key={name}
                class={["tile-use", stylex.attrs(styles.use, pressed && styles.usePressed).class]
                  .filter(Boolean)
                  .join(" ")}
                pressed={pressed}
                onPressedChange={(next) => props.onToggle(name, next)}
              >
                {name}
              </Toggle>
            );
          })}
        </div>
      </footer>
    </article>
  );
}
