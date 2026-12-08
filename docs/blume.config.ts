import ilha from "@ilha/astro";
import { defineConfig } from "blume";

export default defineConfig({
  agents: { llmsTxt: true },
  deployment: {
    base: "/vice",
    site: "https://ryuzcorp.com",
  },
  description:
    "VICE — the opinionated web stack: Void, Ilha, Cello and Effect, styled with StyleX + coatx. Agent-first, from idea to deploy.",
  github: {
    dir: "docs",
    owner: "ryuzcorp",
    repo: "vice",
  },
  integrations: [ilha()],
  logo: "/logo.svg",
  markdown: {
    code: {
      theme: { dark: "catppuccin-mocha", light: "catppuccin-latte" },
    },
  },
  navigation: {
    actions: [{ href: "https://ryuzcorp.com", label: "Ryuz Corp" }],
    sidebar: [
      {
        items: ["/", "/quickstart"],
        label: "Get Started",
      },
      {
        items: [
          "/stack/void",
          "/stack/ilha",
          "/stack/cello",
          "/stack/effect",
          "/stack/styling",
        ],
        label: "Stack",
      },
      {
        items: ["/templates/app", "/templates/website"],
        label: "Templates",
        root: "/templates/app",
      },
      {
        items: [
          "/examples",
          "/examples/blog",
          "/examples/landing",
          "/examples/newsletter",
          "/examples/contact-form",
          "/examples/list-form",
          "/examples/passkeys",
          "/examples/photos",
          "/examples/stripe-checkout",
        ],
        label: "Examples",
        root: "/examples",
      },
      {
        items: ["/cli", "/agents", "/deploy", "/structure", "/changelog"],
        label: "Reference",
      },
    ],
    tabs: [
      { href: "/", label: "Docs", path: "/" },
      { href: "/examples", label: "Examples", path: "/examples" },
      { href: "/new", label: "New", path: "/new" },
    ],
  },
  // Skip Blume's React compiler pass so Vite honors tsconfig `jsxImportSource: "ilha"`.
  react: { compiler: false },
  seo: {
    og: { enabled: false },
    robots: true,
    sitemap: true,
  },
  title: "VICE",
});
