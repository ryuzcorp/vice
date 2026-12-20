import path from "node:path";

import { transformAsync } from "@babel/core";
import stylexBabelPlugin from "@stylexjs/babel-plugin";
import { describe, expect, test } from "vite-plus/test";

import { colors } from "../dist/tokens.stylex.js";

const ROOT = path.join(import.meta.dirname, "..");

interface StylexMetadata {
  stylex?: Parameters<typeof stylexBabelPlugin.processStylexRules>[0];
}

describe("StyleX-compiler consumer integration", () => {
  test("downstream StyleX code can createTheme(colors, ...) and compose buttonStyles", async () => {
    const consumerSource = `
      import * as stylex from "@stylexjs/stylex";
      import { colors } from "./dist/tokens.stylex.js";
      import { buttonStyles } from "./dist/button.js";

      export const brandTheme = stylex.createTheme(colors, {
        primary: "oklch(0.62 0.21 255)",
        ring: "oklch(0.62 0.21 255)",
      });

      const custom = stylex.create({
        square: {
          borderRadius: 0,
        },
      });

      export const squareButton = () =>
        stylex.attrs(buttonStyles.base, buttonStyles.variantDefault, custom.square);
    `;

    const transformed = await transformAsync(consumerSource, {
      babelrc: false,
      configFile: false,
      filename: path.join(ROOT, "consumer-probe.ts"),
      plugins: [
        [
          stylexBabelPlugin,
          {
            dev: false,
            runtimeInjection: false,
            treeshakeCompensation: true,
            unstable_moduleResolution: {
              rootDir: ROOT,
              type: "commonJS",
            },
          },
        ],
      ],
      presets: [["@babel/preset-typescript", { onlyRemoveTypeImports: true }]],
    });

    expect(transformed?.code).toBeTruthy();

    // SAFETY: @stylexjs/babel-plugin attaches collected rules at metadata.stylex.
    const meta = transformed?.metadata as StylexMetadata | undefined;

    const css = stylexBabelPlugin.processStylexRules(meta?.stylex ?? [], {
      useLayers: true,
    });

    // Consumer output follows the same layered contract as dist/styles.css:
    // cascade layers carry ordering, no specificity-bump selectors needed.
    expect(css).toContain("@layer");
    expect(css).not.toContain(":not(#\\#)");

    const primaryVar = /^var\((?<name>--[^,)]+)/u.exec(String(colors.primary))
      ?.groups?.name;

    expect(primaryVar).toBeTruthy();
    expect(css).toContain(`${primaryVar}:oklch(0.62 0.21 255)`);
    expect(css).toContain("border-radius:0");
  });
});
