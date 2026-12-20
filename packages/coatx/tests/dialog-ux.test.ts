import { readFile } from "node:fs/promises";
import path from "node:path";

import { describe, expect, test } from "vite-plus/test";

import { dialogBackdrop, dialogContent } from "../dist/dialog.js";

const CSS_PATH = path.join(import.meta.dirname, "..", "dist", "styles.css");
const css = await readFile(CSS_PATH, "utf-8");

const classesOf = (value: string): string[] =>
  value.split(/\s+/u).filter(Boolean);

const rulesFor = (classNames: string[]): string[] =>
  classNames.flatMap((name) => {
    const escaped = name.replaceAll(/[.*+?^${}()|[\]\\]/gu, "\\$&");

    return [...css.matchAll(new RegExp(`\\.${escaped}\\{[^}]*\\}`, "gu"))].map(
      (match) => match[0]
    );
  });

describe("dialog UX", () => {
  test.each([
    ["sm", "24rem"],
    ["default", "32rem"],
    ["lg", "40rem"],
    ["xl", "48rem"],
  ] as const)("size %s caps width with viewport-aware min()", (size, cap) => {
    const classes = classesOf(dialogContent({ size }));
    const rules = rulesFor(classes);

    expect(
      rules.some((rule) =>
        rule.includes(`max-width:min(${cap},calc(100vw - 2rem))`)
      )
    ).toBe(true);
  });

  test("backdrop sits below dialog content in stacking order", () => {
    const backdropRules = rulesFor(classesOf(dialogBackdrop()));
    const contentRules = rulesFor(classesOf(dialogContent()));

    expect(backdropRules.some((rule) => rule.includes("z-index:50"))).toBe(
      true
    );
    expect(contentRules.some((rule) => rule.includes("z-index:51"))).toBe(true);
  });

  test("backdrop animation is disabled under prefers-reduced-motion", () => {
    const backdropClasses = classesOf(dialogBackdrop());

    const reducedMotionBlocks = [
      ...css.matchAll(
        /@media \(prefers-reduced-motion: reduce\)\{(?<block>[^{}]*\{[^{}]*\})\}/gu
      ),
    ].map((match) => match.groups?.block ?? "");

    const hasOverride = backdropClasses.some((name) => {
      const escaped = name.replaceAll(/[.*+?^${}()|[\]\\]/gu, "\\$&");

      const pattern = new RegExp(
        `\\.${escaped}\\.${escaped}\\{[^}]*(?:animation-name:none|animation-duration:0s)`,
        "u"
      );

      return reducedMotionBlocks.some((block) => pattern.test(block));
    });

    expect(hasOverride).toBe(true);
  });
});
