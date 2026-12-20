import { defineConfig } from "oxfmt";
import ultracite from "ultracite/oxfmt";

export default defineConfig({
  ...ultracite,
  // Documentation site is a standalone Vite+ app checked by `website`'s own `vp check`.
  ignorePatterns: [...(ultracite.ignorePatterns ?? []), "website/**"],
});
