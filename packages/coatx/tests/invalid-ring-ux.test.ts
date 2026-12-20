import { readFile } from "node:fs/promises";
import path from "node:path";

import { describe, expect, test } from "vite-plus/test";

import { checkbox } from "../dist/checkbox.js";
import { comboboxChips } from "../dist/combobox.js";
import { input } from "../dist/input.js";
import { nativeSelect } from "../dist/native-select.js";
import { radio } from "../dist/radio.js";
import { selectTrigger } from "../dist/select.js";
import { textarea } from "../dist/textarea.js";

const CSS_PATH = path.join(import.meta.dirname, "..", "dist", "styles.css");
const css = await readFile(CSS_PATH, "utf-8");

const recipes = {
  input: input({ invalid: true }),
  nativeSelect: nativeSelect({ invalid: true }),
  textarea: textarea({ invalid: true }),
  selectTrigger: selectTrigger({ invalid: true }),
  comboboxChips: comboboxChips(),
  checkbox: checkbox({ invalid: true }),
  radio: radio({ invalid: true }),
} as const;

describe("invalid ring UX", () => {
  test("never uses the ring box-shadow as a border-color", () => {
    expect(css).not.toContain("border-color:0 0 0 3px");
    expect(css).not.toMatch(/border-color:[^;}]*0 0 0 3px/u);
  });

  test.each(Object.entries(recipes))(
    "%s keeps INVALID_RING on box-shadow",
    (_name, classNames) => {
      const hasInvalidRingBoxShadow = classNames
        .split(" ")
        .some((className) =>
          new RegExp(
            `\\.${className}[^{]*\\{[^}]*box-shadow:[^}]*0 0 0 3px[^}]*25%`,
            "u"
          ).test(css)
        );

      expect(hasInvalidRingBoxShadow).toBe(true);
    }
  );
});
