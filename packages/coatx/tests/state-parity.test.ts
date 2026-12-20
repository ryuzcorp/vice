import { readFile } from "node:fs/promises";
import path from "node:path";

import { describe, expect, test } from "vite-plus/test";

import * as coatxIndex from "../dist/index.js";

/**
 * Headless libraries (@ui-sdk/*, @ilha/ui-sdk, Radix, Ark, Base UI, native
 * HTML) put state on the element as attributes, so a recipe spread with no
 * state props must style that state exactly like the matching JS prop does.
 * For every recipe and state prop, each declaration the prop adds has to exist
 * in the no-prop output under one of that state's selectors.
 */

const SELECTORS = {
  CHECKED:
    ":is(:checked, [aria-checked=true], [data-state=checked], [data-checked])",
  CLOSED: ":is([data-state=closed], [data-closed])",
  CURRENT: ":is([aria-current=page], [aria-current=true], [data-active])",
  DISABLED: ":is(:disabled, [aria-disabled=true], [data-disabled])",
  DRAGGING: ":is([data-dragging])",
  EXPANDED: ":is([aria-expanded=true], [data-state=open], [data-open])",
  FRONT: ":is([data-front])",
  HIGHLIGHTED: ":is([data-highlighted], [data-focus], [data-focused])",
  INDETERMINATE:
    ":is(:indeterminate, [aria-checked=mixed], [data-state=indeterminate], [data-indeterminate])",
  INVALID: ":is(:user-invalid, [aria-invalid=true], [data-invalid])",
  OPEN: ":is([open], [data-state=open], [data-open])",
  OUTSIDE: ":is([data-outside])",
  PRESSED: ":is([aria-pressed=true], [data-state=on], [data-pressed])",
  RANGE_END: ":is([data-range-end])",
  RANGE_MIDDLE: ":is([data-range-middle])",
  RANGE_START: ":is([data-range-start])",
  SELECTED: ":is([aria-selected=true], [data-selected], [data-state=active])",
  TODAY: ":is([data-today], [aria-current=date])",
} as const;

type SelectorName = keyof typeof SELECTORS;

const PROP_STATES = {
  active: ["CURRENT", "SELECTED", "PRESSED"],
  checked: ["CHECKED"],
  disabled: ["DISABLED"],
  dragging: ["DRAGGING"],
  expanded: ["EXPANDED", "OPEN"],
  front: ["FRONT"],
  highlighted: ["HIGHLIGHTED"],
  indeterminate: ["INDETERMINATE"],
  invalid: ["INVALID"],
  open: ["OPEN", "EXPANDED"],
  outside: ["OUTSIDE"],
  pressed: ["PRESSED"],
  rangeEnd: ["RANGE_END"],
  rangeMiddle: ["RANGE_MIDDLE"],
  rangeStart: ["RANGE_START"],
  selected: ["SELECTED"],
  today: ["TODAY"],
} satisfies Record<string, readonly SelectorName[]>;

/** `recipe.prop` pairs whose prop styling has no attribute equivalent, with the reason. */
const EXCEPTIONS = {} satisfies Record<string, string>;

const NOT_RECIPES = {
  colors: true,
  cx: true,
  darkTheme: true,
  fonts: true,
  lightTheme: true,
  motion: true,
  radii: true,
  shadows: true,
  theme: true,
  themeStyle: true,
  themeVars: true,
} satisfies Record<string, true>;

interface AtomRule {
  context: string;
  declarations: Map<string, string>;
  suffix: string;
}

const splitTopLevel = (text: string, separator: string): string[] => {
  const parts: string[] = [];
  let depth = 0;
  let quote = "";
  let start = 0;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];

    if (quote) {
      if (ch === quote) {
        quote = "";
      }
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "(") {
      depth += 1;
    } else if (ch === ")") {
      depth -= 1;
    } else if (ch === separator && depth === 0) {
      parts.push(text.slice(start, i));
      start = i + 1;
    }
  }

  parts.push(text.slice(start));

  return parts;
};

const parseDeclarations = (body: string): Map<string, string> => {
  const map = new Map<string, string>();

  for (const part of splitTopLevel(body, ";")) {
    const idx = part.indexOf(":");

    if (idx > 0) {
      map.set(part.slice(0, idx).trim(), part.slice(idx + 1).trim());
    }
  }

  return map;
};

const ATOM_SELECTOR = /^\.(?<cls>[a-z0-9]+)(?:\.\k<cls>)*(?<suffix>.*)$/u;

/** Map each atomic class to its rules: pseudo/attribute suffix, at-rule context, declarations. */
const parseAtoms = (css: string): Map<string, AtomRule[]> => {
  const atoms = new Map<string, AtomRule[]>();

  const walk = (text: string, context: string[]): void => {
    let i = 0;

    while (i < text.length) {
      const open = text.indexOf("{", i);

      if (open === -1) {
        return;
      }

      const head = text.slice(i, open).split(";").at(-1)?.trim() ?? "";
      let depth = 1;
      let j = open + 1;

      while (j < text.length && depth > 0) {
        if (text[j] === "{") {
          depth += 1;
        } else if (text[j] === "}") {
          depth -= 1;
        }

        j += 1;
      }

      const body = text.slice(open + 1, j - 1);

      if (head.startsWith("@layer")) {
        walk(body, context);
      } else if (head.startsWith("@keyframes")) {
        // Keyframe steps are not atoms.
      } else if (head.startsWith("@")) {
        walk(body, [...context, head]);
      } else {
        for (const selector of splitTopLevel(head, ",")) {
          const match = ATOM_SELECTOR.exec(selector.trim());
          const cls = match?.groups?.cls;

          if (cls) {
            const rules = atoms.get(cls) ?? [];
            rules.push({
              context: context.join(" "),
              declarations: parseDeclarations(body),
              suffix: match.groups?.suffix ?? "",
            });
            atoms.set(cls, rules);
          }
        }
      }

      i = j;
    }
  };

  walk(css, []);

  return atoms;
};

const css = await readFile(
  path.join(import.meta.dirname, "..", "dist", "styles.css"),
  "utf-8"
);

const atoms = parseAtoms(css);

const plainDeclarations = (classes: Iterable<string>): Map<string, string> => {
  const out = new Map<string, string>();

  for (const cls of classes) {
    for (const rule of atoms.get(cls) ?? []) {
      if (rule.suffix === "" && rule.context === "") {
        for (const [prop, value] of rule.declarations) {
          out.set(prop, value);
        }
      }
    }
  }

  return out;
};

const hasStateDeclaration = (
  classes: Iterable<string>,
  selectors: readonly string[],
  prop: string,
  value: string
): boolean => {
  for (const cls of classes) {
    for (const rule of atoms.get(cls) ?? []) {
      if (
        rule.context === "" &&
        selectors.includes(rule.suffix) &&
        rule.declarations.get(prop) === value
      ) {
        return true;
      }
    }
  }

  return false;
};

type ProbeRecipe = (options?: Record<string, boolean>) => string;

describe("state parity between JS props and state attributes", () => {
  test("every state prop's styling also applies via its state attributes", () => {
    const failures: string[] = [];
    let compared = 0;

    for (const [name, value] of Object.entries(coatxIndex)) {
      if (Object.hasOwn(NOT_RECIPES, name) || name.endsWith("Styles")) {
        continue;
      }

      // SAFETY: non-excluded dist exports are recipes (asserted by recipes.test.ts).
      const recipe = value as ProbeRecipe;

      const base = new Set(recipe({}).split(" ").filter(Boolean));

      const baseDeclarations = plainDeclarations(base);

      for (const [prop, stateNames] of Object.entries(PROP_STATES)) {
        const added = recipe({ [prop]: true })
          .split(" ")
          .filter((cls) => cls !== "" && !base.has(cls));

        if (added.length === 0) {
          continue;
        }

        compared += 1;

        if (Object.hasOwn(EXCEPTIONS, `${name}.${prop}`)) {
          continue;
        }

        const selectors = stateNames.map((state) => SELECTORS[state]);

        for (const [cssProp, cssValue] of plainDeclarations(added)) {
          if (baseDeclarations.get(cssProp) === cssValue) {
            continue;
          }

          if (!hasStateDeclaration(base, selectors, cssProp, cssValue)) {
            failures.push(
              `${name}.${prop}: ${cssProp}:${cssValue} missing under ${stateNames.join("|")}`
            );
          }
        }
      }
    }

    expect(compared).toBeGreaterThan(50);
    expect(failures).toEqual([]);
  });
});
