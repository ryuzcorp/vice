import { readFile } from "node:fs/promises";
import path from "node:path";

import { describe, expect, test } from "vite-plus/test";

const CSS_PATH = path.join(import.meta.dirname, "..", "dist", "styles.css");

// Canonical native/headless state conditions shared by every recipe.
const STATE_SELECTORS = [
  ":is([open], [data-state=open], [data-open])",
  ":is([data-state=closed], [data-closed])",
  ":is(details):not([open])",
  ":is([open])",
  ":is([aria-expanded=true], [data-state=open], [data-open])",
  ":is(:checked, [aria-checked=true], [data-state=checked], [data-checked])",
  ":is(:indeterminate, [aria-checked=mixed], [data-state=indeterminate], [data-indeterminate])",
  ":is([data-highlighted], [data-focus], [data-focused])",
  ":is([aria-selected=true], [data-selected], [data-state=active])",
  ":is([aria-current=page], [aria-current=true], [data-active])",
  ":is([aria-pressed=true], [data-state=on], [data-pressed])",
  ":is(:user-invalid, [aria-invalid=true], [data-invalid])",
  ":is(:disabled, [aria-disabled=true], [data-disabled])",
  ":dir(rtl)",
  ":is([data-today], [aria-current=date])",
  ":is([data-range-start])",
  ":is([data-range-middle])",
  ":is([data-range-end])",
  ":is([data-outside])",
  ":is([data-dragging])",
  ":is([data-front])",
] as const;

const css = await readFile(CSS_PATH, "utf-8");

describe("dist/styles.css contract", () => {
  test("is layered without specificity bumps", () => {
    expect(css).toContain("@layer");
    expect(css).not.toContain(":not(#\\#)");
  });

  test.each(STATE_SELECTORS)("styles native/headless state %s", (selector) => {
    expect(css).toContain(selector);
  });
});
