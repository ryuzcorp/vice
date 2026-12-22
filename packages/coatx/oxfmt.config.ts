import { defineConfig } from "oxfmt";
import ultracite from "ultracite/oxfmt";

export default defineConfig({
  ...ultracite,
  // Documentation site is a standalone Vite+ app checked by `website`'s own `vp check`.
  // Fixtures carry intentional violations for tests/oxlint-plugin.test.ts.
  ignorePatterns: [
    ...(ultracite.ignorePatterns ?? []),
    "website/**",
    "tests/fixtures/**",
  ],
});
