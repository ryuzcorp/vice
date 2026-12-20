import { readFile } from "node:fs/promises";
import path from "node:path";

import { describe, expect, test } from "vite-plus/test";

import {
  command,
  commandDialogContent,
  commandDialogRoot,
  commandEmpty,
  commandInput,
  commandInputWrapper,
  commandItem,
  commandList,
} from "../dist/command.js";
import * as coatxIndex from "../dist/index.js";

const css = await readFile(
  path.join(import.meta.dirname, "..", "dist", "styles.css"),
  "utf-8"
);

const HIGHLIGHTED = ":is([data-highlighted], [data-focus], [data-focused])";

const SELECTED =
  ":is([aria-selected=true], [data-selected], [data-state=active])";

interface Atom {
  suffix: string;
  declarations: Map<string, string>;
}

const parseDeclarations = (body: string): Map<string, string> => {
  const map = new Map<string, string>();

  for (const part of body.split(";")) {
    const idx = part.indexOf(":");

    if (idx > 0) {
      map.set(part.slice(0, idx).trim(), part.slice(idx + 1).trim());
    }
  }

  return map;
};

const atomsFor = (classes: string): Atom[] => {
  const atoms: Atom[] = [];

  for (const cls of classes.split(/\s+/u).filter(Boolean)) {
    const pattern = new RegExp(
      `\\.${cls}(?![a-zA-Z0-9_-])([^{]*)\\{([^}]*)\\}`,
      "gu"
    );

    let match: RegExpExecArray | null;

    while ((match = pattern.exec(css)) !== null) {
      atoms.push({
        suffix: match[1].trim(),
        declarations: parseDeclarations(match[2]),
      });
    }
  }

  return atoms;
};

const declarationsFor = (classes: string, suffix = ""): Map<string, string> => {
  const map = new Map<string, string>();

  for (const atom of atomsFor(classes)) {
    if (atom.suffix === suffix) {
      for (const [prop, value] of atom.declarations) {
        map.set(prop, value);
      }
    }
  }

  return map;
};

const normalize = (value: string): string =>
  value
    .replaceAll(/\s+/gu, "")
    .replaceAll(/(?<prefix>^|[^0-9])0\./gu, "$<prefix>.");

const keyframesBlock = (name: string): string => {
  const start = css.indexOf(`@keyframes ${name}{`);

  expect(start).toBeGreaterThanOrEqual(0);

  let depth = 0;

  for (let i = css.indexOf("{", start); i < css.length; i += 1) {
    if (css[i] === "{") {
      depth += 1;
    } else if (css[i] === "}") {
      depth -= 1;

      if (depth === 0) {
        return css.slice(start, i + 1);
      }
    }
  }

  throw new Error(`Unclosed @keyframes ${name}`);
};

describe("command UX fixes", () => {
  test("commandEmpty is hidden while :empty or lacking data-empty", () => {
    const classes = commandEmpty();
    const atoms = atomsFor(classes);

    const hiddenSuffixes = atoms
      .filter((atom) => atom.declarations.get("display") === "none")
      .map((atom) => atom.suffix);

    expect(hiddenSuffixes).toContain(":empty");
    expect(hiddenSuffixes).toContain(":not([data-empty])");
    expect(css).toMatch(/\.\w+:empty\{display:none\}/u);
    expect(css).toMatch(/\.\w+:not\(\[data-empty\]\)\{display:none\}/u);
  });

  test("commandItem highlights only via data-highlighted without hover background or selected bold", () => {
    const base = commandItem();
    const baseAtoms = atomsFor(base);

    for (const atom of baseAtoms) {
      if (atom.suffix.includes(":hover")) {
        expect(atom.declarations.has("background-color")).toBe(false);
        expect(atom.declarations.has("background")).toBe(false);
      }
    }

    const selectedAtoms = baseAtoms.filter(
      (atom) => atom.suffix === SELECTED && atom.declarations.size > 0
    );

    expect(selectedAtoms).toEqual([]);
    expect(declarationsFor(base).get("font-weight")).toBe("400");

    const highlightedBackground = baseAtoms
      .find(
        (atom) =>
          atom.suffix === HIGHLIGHTED &&
          atom.declarations.has("background-color")
      )
      ?.declarations.get("background-color");

    expect(highlightedBackground).toBeTruthy();

    const highlighted = commandItem({ highlighted: true });

    expect(highlighted).not.toBe(base);

    const addedClasses = highlighted
      .split(/\s+/u)
      .filter((cls) => cls.length > 0 && !base.split(/\s+/u).includes(cls));

    expect(
      atomsFor(addedClasses.join(" ")).some(
        (atom) =>
          atom.declarations.get("background-color") === highlightedBackground
      )
    ).toBe(true);

    const selected = commandItem({ selected: true });

    expect(selected).toBe(base);
    expect(declarationsFor(selected).get("font-weight")).toBe("400");
    expect(
      declarationsFor(commandItem({ selected: true, highlighted: true })).get(
        "background-color"
      )
    ).toBe(declarationsFor(highlighted).get("background-color"));
  });

  test("commandList pads items and sets scroll padding", () => {
    const atoms = atomsFor(commandList());

    expect(
      atoms.some(
        (atom) =>
          atom.suffix === "" &&
          normalize(atom.declarations.get("scroll-padding-block") ?? "") ===
            ".5rem"
      )
    ).toBe(true);
    expect(
      atoms.some(
        (atom) =>
          atom.suffix === "" &&
          normalize(atom.declarations.get("padding-block") ?? "") === ".25rem"
      )
    ).toBe(true);
    expect(
      atoms.some(
        (atom) =>
          atom.suffix === "" &&
          normalize(atom.declarations.get("padding-inline") ?? "") === ".25rem"
      )
    ).toBe(true);
  });

  test("command root is auto height and input/wrapper allow shrinking", () => {
    const root = declarationsFor(command());

    expect(root.get("height")).toBe("auto");
    expect(root.get("height")).not.toBe("100%");

    const input = declarationsFor(commandInput());

    expect(input.get("box-sizing")).toBe("border-box");
    expect(input.get("min-width")).toBe("0");

    const wrapper = declarationsFor(commandInputWrapper());

    expect(wrapper.get("flex-shrink")).toBe("0");
    expect(wrapper.get("box-sizing")).toBe("border-box");
  });

  test("commandDialogContent is a top-anchored dialog panel with its own animation", () => {
    const content = commandDialogContent();
    const decls = declarationsFor(content);

    expect(content.length).toBeGreaterThan(0);
    expect(commandDialogContent({ class: "extra" }).endsWith(" extra")).toBe(
      true
    );
    expect(coatxIndex.commandDialogContent()).toBe(content);

    expect(decls.get("position")).toBe("fixed");
    expect(decls.get("top")).toBe("14vh");
    expect(decls.get("left")).toBe("50%");
    expect(decls.get("transform")).toBe("translateX(-50%)");
    expect(decls.get("overflow")).toBe("hidden");
    expect(decls.get("border-width")).toBe("1px");
    expect(decls.get("border-style")).toBe("solid");
    expect(decls.get("z-index")).toBe("51");
    expect(decls.has("box-shadow")).toBe(true);
    expect(decls.has("background-color")).toBe(true);
    expect(decls.has("color")).toBe(true);
    expect(decls.get("padding-block")).toBe("0");
    expect(decls.get("padding-inline")).toBe("0");
    expect(normalize(decls.get("width") ?? "")).toBe(
      "min(40rem,calc(100vw-2rem))"
    );
    expect(normalize(decls.get("max-width") ?? "")).toBe("calc(100vw-2rem)");

    const animationName = decls.get("animation-name");

    expect(animationName).toBeTruthy();

    const keyframes = keyframesBlock(animationName ?? "");

    expect(keyframes).toContain("translateX(-50%)");
    expect(keyframes).toContain("translateY");
    expect(keyframes).not.toMatch(/translate\(\s*-50%/u);

    const dialogRoot = declarationsFor(commandDialogRoot());

    expect(dialogRoot.get("border-width")).toBe("0");
    expect(dialogRoot.get("border-radius")).toBe("0");
    expect(dialogRoot.get("box-shadow")).toBe("none");
    expect(dialogRoot.get("background-color")).toBe("transparent");
    expect(commandDialogRoot({ class: "extra" }).endsWith(" extra")).toBe(true);
  });
});
