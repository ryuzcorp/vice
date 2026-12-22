import { defineConfig } from "oxlint";
import antiSlop from "ultracite/oxlint/anti-slop";
import core from "ultracite/oxlint/core";

export default defineConfig({
  extends: [antiSlop, core],
  ignorePatterns: [
    ...(core.ignorePatterns ?? []),
    "dist/**",
    "dist-pages/**",
    // Documentation site & Apache-2.0 sink demo (not published in coatx tarball).
    "sink/**",
    "website/**",
    // oxlint fixtures carry intentional violations for tests/oxlint-plugin.test.ts.
    "tests/fixtures/**",
  ],
  overrides: [
    {
      files: ["src/index.ts"],
      rules: {
        "oxc/no-barrel-file": "off",
      },
    },
  ],
});
