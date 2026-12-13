import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    ignorePatterns: ["dist", ".blume", ".astro"],
  },
  lint: {
    ignorePatterns: ["dist", ".blume", ".astro"],
  },
  staged: {
    "*": "vp check --fix",
  },
});
