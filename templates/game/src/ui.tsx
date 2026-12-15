/**
 * Reactive HUD and touch controls, mounted into the static shell by
 * `src/main.ts`. The canvas stays static HTML; only score and the touch pad
 * are Ilha islands. Buttons are `@ilha/ui-sdk` headless buttons styled with
 * coatx button recipes, and layout classes come from `src/layout.ts`.
 */

import { layout } from "./layout";
import { Button } from "@ilha/ui-sdk/button";
import { button } from "coatx/button";
import { card } from "coatx/card";
import { kbd } from "coatx/kbd";
import { atom, mount, watch } from "ilha";
import type { AtomHandle } from "ilha";


export interface GameUi {
  /** Update the HUD score; call only when the simulation score changes. */
  readonly setScore: (score: number) => void;
}

/** Mount the reactive HUD and touch pad into their static shell roots. */
export function mountGameUi(onReset: () => void): GameUi {
  const hudRoot = document.getElementById("hud");
  const touchRoot = document.getElementById("touch");
  if (!(hudRoot instanceof HTMLElement) || !(touchRoot instanceof HTMLElement)) {
    throw new Error("Game page is missing its HUD roots");
  }

  let setScore!: (score: number) => void;

  mount(hudRoot, () => {
    const score = atom(0);
    setScore = score.set;
    return GameHud({ score, onReset });
  });
  mount(touchRoot, TouchControls);

  return { setScore };
}

export interface GameHudProps {
  readonly score: AtomHandle<number>;
  readonly onReset: () => void;
}

export function GameHud({ score, onReset }: GameHudProps) {
  return (
    <>
      <div class={`brand ${layout.brand}`}>
        <span class={`mark ${layout.mark}`} aria-hidden="true"></span>
        <h1 class={layout.brandTitle}>Collect</h1>
      </div>
      <div class={`stats ${layout.stats}`}>
        <div class={`score-card ${card()} ${layout.scoreCard}`}>
          <span class={`label ${layout.scoreLabel}`}>Score</span>
          <output id="score" class={`value ${layout.scoreValue}`} aria-live="polite">
            {score()}
          </output>
        </div>
        <Button
          type="button"
          class={`reset ${button({ variant: "outline", class: layout.reset })}`}
          aria-label="Reset game"
          onClick={(event) => {
            if (event.currentTarget instanceof HTMLElement) event.currentTarget.blur();
            onReset();
          }}
        >
          Reset <kbd class={`${kbd()} ${layout.resetKbd}`}>R</kbd>
        </Button>
      </div>
    </>
  );
}

interface PadProps {
  readonly keyName: string;
  readonly label: string;
  readonly glyph: string;
  readonly layoutClass: string;
}

function PadButton({ keyName, label, glyph, layoutClass }: PadProps) {
  const pointer = atom.lazy<{ id: number | null }>(() => ({ id: null }), {
    snapshot: false,
  })();
  const pressed = atom(false);

  const release = () => {
    if (pointer.id === null) return;
    pointer.id = null;
    pressed.set(false);
    window.dispatchEvent(new KeyboardEvent("keyup", { key: keyName }));
  };

  watch.once(() => {
    const onBlur = () => release();
    const onLostCapture = (event: PointerEvent) => {
      if (event.pointerId === pointer.id) release();
    };
    window.addEventListener("blur", onBlur);
    window.addEventListener("lostpointercapture", onLostCapture, true);
    return () => {
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("lostpointercapture", onLostCapture, true);
      release();
    };
  });

  return (
    <Button
      type="button"
      data-key={keyName}
      data-pressed={pressed() ? "true" : undefined}
      aria-label={label}
      class={button({
        variant: "outline",
        size: "iconLg",
        class: `pad ${layout.pad} ${layoutClass}${pressed() ? " pressed" : ""}`,
      })}
      onpointerdown={(event) => {
        if (pointer.id !== null) return;
        pointer.id = event.pointerId;
        pressed.set(true);
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          // Pointer capture is best-effort; the button still tracks its own pointer.
        }
        window.dispatchEvent(new KeyboardEvent("keydown", { key: keyName }));
      }}
      onpointerup={(event) => {
        if (event.pointerId === pointer.id) release();
      }}
      onpointercancel={(event) => {
        if (event.pointerId === pointer.id) release();
      }}
      oncontextmenu={(event) => event.preventDefault()}
    >
      {glyph}
    </Button>
  );
}

export function TouchControls() {
  return (
    <div class={`dpad ${layout.dpad}`}>
      <PadButton
        keyName="ArrowUp"
        label="Move up"
        glyph="▲"
        layoutClass={`up ${layout.padUp}`}
      />
      <PadButton
        keyName="ArrowLeft"
        label="Move left"
        glyph="◀"
        layoutClass={`left ${layout.padLeft}`}
      />
      <span class={`pad-hub ${layout.padHub}`} aria-hidden="true"></span>
      <PadButton
        keyName="ArrowRight"
        label="Move right"
        glyph="▶"
        layoutClass={`right ${layout.padRight}`}
      />
      <PadButton
        keyName="ArrowDown"
        label="Move down"
        glyph="▼"
        layoutClass={`down ${layout.padDown}`}
      />
    </div>
  );
}
