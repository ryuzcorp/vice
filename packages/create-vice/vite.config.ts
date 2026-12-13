import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    ignorePatterns: ["dist", "templates", "examples"],
  },
  lint: {
    ignorePatterns: ["dist", "templates", "examples"],
  },
  staged: {
    "*": "vp check --fix",
  },
});
