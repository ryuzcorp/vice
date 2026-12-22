import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    ignorePatterns: ["dist", ".cloudflare", ".void", ".wrangler", ".astro"],
  },
  lint: {
    jsPlugins: ["ilha/oxlint", "coatx/oxlint"],
    ignorePatterns: ["dist", ".cloudflare", ".void", ".wrangler", ".astro"],
    rules: {
      "oxlint-plugin-ilha/function-in-atom": "error",
      "oxlint-plugin-ilha/no-conditional-primitive": "error",
      "oxlint-plugin-ilha/no-instruction-outside-generator": "error",
      "oxlint-plugin-ilha/no-primitive-outside-component": "error",
      "oxlint-plugin-ilha/no-react-props": "error",
      "oxlint-plugin-ilha/require-key-in-map": "error",
      "oxlint-plugin-coatx/no-utility-classes": "error",
      "oxlint-plugin-coatx/no-hardcoded-color": "error",
      "oxlint-plugin-coatx/no-unstyled-control": "error",
      "oxlint-plugin-coatx/no-other-ui-kit": "error",
    },
  },
  staged: {
    "*": "vp check --fix",
  },
  test: {
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
