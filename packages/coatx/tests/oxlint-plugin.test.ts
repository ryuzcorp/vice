import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";

import { describe, expect, test } from "vite-plus/test";

const require = createRequire(import.meta.url);

interface CoatxOxlintPlugin {
  meta: { name: string };
  rules: {
    "no-utility-classes": unknown;
    "no-hardcoded-color": unknown;
    "no-unstyled-control": unknown;
    "no-other-ui-kit": unknown;
  };
}

const plugin: CoatxOxlintPlugin = require("../dist/oxlint.cjs");

const FIXTURES = path.join(import.meta.dirname, "fixtures/oxlint");

const RULES = [
  "no-utility-classes",
  "no-hardcoded-color",
  "no-unstyled-control",
  "no-other-ui-kit",
] as const;

type Rule = (typeof RULES)[number];

interface Diagnostic {
  message: string;
  code: string;
  filename: string;
}

const runOxlint = (files: string[]): Diagnostic[] => {
  const dir = mkdtempSync(path.join(tmpdir(), "coatx-oxlint-"));

  writeFileSync(
    path.join(dir, "oxlint.config.json"),
    JSON.stringify({
      jsPlugins: [path.join(import.meta.dirname, "..", "dist", "oxlint.cjs")],
      rules: Object.fromEntries(
        RULES.map((rule) => [`oxlint-plugin-coatx/${rule}`, "error"])
      ),
    })
  );

  const result = spawnSync(
    "bun",
    [
      "x",
      "oxlint",
      "--config",
      path.join(dir, "oxlint.config.json"),
      "--disable-nested-config",
      "--format",
      "json",
      ...files.map((file) => path.join(FIXTURES, file)),
    ],
    { cwd: dir, encoding: "utf-8" }
  );

  if (!result.stdout) {
    throw new Error(`oxlint produced no output: ${result.stderr}`);
  }

  // SAFETY: oxlint --format json always emits `{ diagnostics: [...] }`; a shape
  // mismatch throws below when diagnostics is filtered.
  const parsed = JSON.parse(result.stdout) as { diagnostics: Diagnostic[] };

  return parsed.diagnostics.filter((diagnostic) =>
    diagnostic.code.startsWith("coatx(")
  );
};

const byRule = (diagnostics: Diagnostic[], rule: Rule): Diagnostic[] =>
  diagnostics.filter((diagnostic) => diagnostic.code === `coatx(${rule})`);

test("plugin shape mirrors ilha/oxlint", () => {
  expect(plugin.meta.name).toBe("oxlint-plugin-coatx");
  expect(Object.keys(plugin.rules).toSorted()).toEqual([...RULES].toSorted());
});

describe("coatx/oxlint over fixtures (real oxlint)", () => {
  test("valid fixtures are silent", () => {
    const diagnostics = runOxlint([
      "utility-valid.tsx",
      "color-valid.tsx",
      "control-valid.tsx",
      "uikit-valid.ts",
      "vite.config.ts",
    ]);

    expect(diagnostics).toEqual([]);
  });

  test("no-utility-classes", () => {
    const diagnostics = runOxlint(["utility-invalid.tsx"]);

    expect(byRule(diagnostics, "no-hardcoded-color")).toEqual([]);
    expect(byRule(diagnostics, "no-unstyled-control")).toEqual([]);
    expect(byRule(diagnostics, "no-other-ui-kit")).toEqual([]);

    // One report per class value: weak tokens join their strong siblings.
    const hits = byRule(diagnostics, "no-utility-classes").map(
      (diagnostic) =>
        diagnostic.message.match(/Class(?:es)? "(?<names>.*?)" looks?/u)?.[1]
    );

    expect(hits).toHaveLength(9);

    expect(hits.toSorted()).toEqual(
      [
        "flex, px-4",
        "grid, md:hover:block, dark:bg-black/50",
        "text-red-500, w-[100px]",
        "hover:bg-blue-600, rounded-lg",
        "items-center, justify-between, gap-4",
        "flex, px-4",
        "md:block",
        "hover:underline, dark:invert",
        "text-muted-foreground",
      ].toSorted()
    );
  });

  test("no-hardcoded-color", () => {
    const diagnostics = runOxlint(["color-invalid.tsx"]);

    expect(byRule(diagnostics, "no-utility-classes")).toEqual([]);
    expect(byRule(diagnostics, "no-unstyled-control")).toEqual([]);
    expect(byRule(diagnostics, "no-other-ui-kit")).toEqual([]);

    // Each offending colour reports on its own, not the whole declaration.
    const hits = byRule(diagnostics, "no-hardcoded-color").map(
      (diagnostic) => diagnostic.message.match(/"(?<name>[^"]*)" in a/u)?.[1]
    );

    expect(hits.toSorted()).toEqual(
      [
        "#ffffff",
        "rgba(110, 231, 200, 0.55)",
        "oklch(0.6 0.2 250)",
        "rgb(0,0,0)",
        "red",
        "hsl(220 80% 50%)",
        "red",
        "blue",
        "#fff",
      ].toSorted()
    );
  });

  test("no-unstyled-control", () => {
    const diagnostics = runOxlint(["control-invalid.tsx"]);

    expect(byRule(diagnostics, "no-utility-classes")).toEqual([]);
    expect(byRule(diagnostics, "no-hardcoded-color")).toEqual([]);
    expect(byRule(diagnostics, "no-other-ui-kit")).toEqual([]);

    const hits = byRule(diagnostics, "no-unstyled-control");

    expect(hits).toHaveLength(8);

    const checkbox = hits.find(
      (hit) =>
        hit.message.includes("<input>") && hit.message.includes("checkbox")
    );

    expect(checkbox?.message).toContain(
      'Checkbox from "@ilha/ui-sdk/checkbox"'
    );
    expect(checkbox?.message).toContain('checkbox() from "coatx/checkbox"');
  });

  test("no-other-ui-kit", () => {
    const diagnostics = runOxlint(["uikit-invalid.ts", "vite.config.ts"]);

    expect(byRule(diagnostics, "no-utility-classes")).toEqual([]);
    expect(byRule(diagnostics, "no-hardcoded-color")).toEqual([]);
    expect(byRule(diagnostics, "no-unstyled-control")).toEqual([]);

    const hits = byRule(diagnostics, "no-other-ui-kit").map(
      (diagnostic) =>
        diagnostic.message.match(/Import of "(?<name>.*?)" pulls/u)?.[1]
    );

    expect(hits.toSorted()).toEqual(
      [
        "react",
        "react-dom/client",
        "tailwindcss",
        "@radix-ui/react-dialog",
        "@mui/material",
        "styled-components",
        "@emotion/css",
        "@headlessui/react",
        "antd",
      ].toSorted()
    );
  });

  test("every message ends with a Fix and a docs link", () => {
    const diagnostics = runOxlint([
      "utility-invalid.tsx",
      "color-invalid.tsx",
      "control-invalid.tsx",
      "uikit-invalid.ts",
    ]);

    expect(diagnostics.length).toBeGreaterThan(0);

    for (const diagnostic of diagnostics) {
      expect(diagnostic.message).toContain("Fix: ");
      expect(diagnostic.message).toContain("https://ryuzcorp.com/coatx/lint#");
    }
  });
});
