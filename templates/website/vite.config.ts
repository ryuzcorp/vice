import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    ignorePatterns: ["dist", ".cloudflare", ".void", ".wrangler", ".astro"],
  },
  lint: {
    jsPlugins: ["ilha/oxlint"],
    ignorePatterns: ["dist", ".cloudflare", ".void", ".wrangler", ".astro"],
    rules: {
      "oxlint-plugin-ilha/function-in-atom": "error",
      "oxlint-plugin-ilha/no-conditional-primitive": "error",
      "oxlint-plugin-ilha/no-instruction-outside-generator": "error",
      "oxlint-plugin-ilha/no-primitive-outside-component": "error",
      "oxlint-plugin-ilha/no-react-props": "error",
      "oxlint-plugin-ilha/require-key-in-map": "error",
    },
  },
  staged: {
    "*": "vp check --fix",
  },
  test: {
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
