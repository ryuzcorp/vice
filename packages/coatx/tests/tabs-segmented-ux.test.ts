import { readFile } from "node:fs/promises";
import path from "node:path";

import { describe, expect, test } from "vite-plus/test";

import { segmentedControlItem } from "../dist/segmented-control.js";
import { tabsTab } from "../dist/tabs.js";

const CSS_PATH = path.join(import.meta.dirname, "..", "dist", "styles.css");

const css = await readFile(CSS_PATH, "utf-8");

const rules = Array.from(
  css.matchAll(/(?<selector>[^{}]+)\{(?<declarations>[^{}]*)\}/gu),
  ({ groups }) => ({
    declarations: (groups?.declarations ?? "").trim(),
    selector: (groups?.selector ?? "").trim(),
  })
);

describe("tabs and segmented control UX", () => {
  test("line tab keeps a visible focus-visible ring", () => {
    for (const options of [
      { variant: "line" as const },
      { selected: true, variant: "line" as const },
    ]) {
      const classes = tabsTab(options).split(/\s+/u).filter(Boolean);

      const focusRules = rules.filter(
        (rule) =>
          rule.selector.includes(":focus-visible") &&
          rule.declarations.includes("box-shadow:") &&
          rule.declarations.includes("color-mix(") &&
          classes.some((className) => rule.selector.includes(`.${className}`))
      );

      expect(focusRules.length).toBeGreaterThan(0);
    }
  });

  test("segmented item declares border width, style and radius", () => {
    const classes = segmentedControlItem().split(/\s+/u).filter(Boolean);

    const declarations = rules
      .filter(
        (rule) =>
          !rule.selector.includes(":") &&
          classes.some((className) => rule.selector.includes(`.${className}`))
      )
      .map((rule) => rule.declarations);

    expect(
      declarations.some((value) => value.includes("border-width:1px"))
    ).toBe(true);
    expect(
      declarations.some((value) => value.includes("border-style:solid"))
    ).toBe(true);
    expect(
      declarations.some((value) => /border-radius:var\(/u.test(value))
    ).toBe(true);
  });
});
