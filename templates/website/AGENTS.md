# AGENTS.md — website template

Checks: `bun run verify` (types + lint + tests — all three run, always)
before you call anything done; types are `astro sync` + `tsc --noEmit`, not
a build. `bun run check` is a format check plus `verify` — it never installs;
installing is a separate `bun install`. Formatting is `vp fmt`, shell only.
Without a shell, use your host's agent tools: they run the same scripts.

Stack: Ilha for components and state, @ilha/ui-sdk for interactive widgets,
coatx recipes for surfaces and controls, StyleX for layout only. Shell
reference: `node_modules/coatx/dist/*.d.ts`,
https://ryuzcorp.com/coatx/llms.txt, https://ui-sdk.dev/llms.txt (hosts may
serve these as docs topics). No React, no Tailwind, no other UI kit, no
hardcoded colours; the base stylesheets stay.

Which template: content sites — landing, portfolio, blog, event pages.
Mostly static prerendered HTML with islands; at most one or two server
routes to D1. Accounts, live state, dashboards, or more than one table
belong in `app`. Pages are files (`index.astro` → `/`); list new pages in
`sitemap.xml.ts`.

Prerender vs server routes: pages prerender by default. A route needing
bindings opts out with `export const prerender = false` (without it, the
route renders once at build time, where bindings don't exist). Read bindings
only via `import { env } from "cloudflare:workers"` (`Astro.locals` runtime
env was removed in Astro 6 and throws). Declare new bindings on
`Cloudflare.Env` in `src/env.d.ts`. Keep server routes few and small.

Content: Markdown posts with frontmatter; the collection schema
(`src/content.config.ts`) is the contract (`title`, `description`, `date`;
`draft: true` stays out). Feed and sitemap need absolute links — set
`SITE_URL` once the site has its own domain. Images live in `public/`
(`/photo.jpg`).

Islands are plain Ilha components: `atom`/`watch` at the top level, same
order every render — never in `if`, loops, callbacks, or after `await`.

```astro
---
import Signup from "../islands/Signup.tsx";
---

<Signup client:load />
```

`client:load` above the fold; `client:idle` or `client:visible` below it;
`client:only` skips SSR and mounts fresh. Island props are JSON only —
never forward an Astro `<slot />` into an island. Until hydration, handlers
don't exist — keep controls usable or disabled, never silently dead. Test
with `renderHtml` from `ilha/test`.

Styling: one coatx recipe class per element; @ilha/ui-sdk parts for headless
behaviour, one recipe per part, static strings so SSR matches hydration.
Layout in `src/styles/*.stylex.ts` via `stylex.create` — `.astro` files use
the exported plain class strings, never `stylex.props`. Brand tokens arrive
as `themeStyle()` on `#vice-root`; the pre-paint script in `Base.astro`
applies the saved mode before first paint.
CSS order in `global.css` is the law: `@layer ui-sdk, coatx;` first, then
`@ui-sdk/core/layer.css` and coatx as `layer(coatx)`, then a minimal reset;
app StyleX loads last and wins. Never import `@ui-sdk/core/web.css`.

Phones first: every page must work at 360px. `charset` + `viewport` first in
`head`; stack by default, spread out from small breakpoints up; generous tap
targets, `min-height: 100dvh`. Wide screens get `navigation-menu` links,
phones get `MobileNav`.

cello: `session: false` opts out of Astro sessions (no SESSION KV namespace)
— drop it and declare KV in `void.config.ts` if sessions are ever needed.
No Workers AI, Vectorize, or Cache bindings; no module-scope state;
prerendered pages are static, server routes read fresh state per request. No
loopback, private, link-local, or metadata traffic; SMTP 25/465/587 blocked
— mail goes through an HTTP API. Stream large downloads.

D1: this shell declares no Worker bindings — a static asset-only site with
bindings fails its first deploy. The first server route needing data adds
the D1 binding in `void.config.ts` (see the `newsletter` example);
`src/env.d.ts` already declares `DB` for that route. Schema changes ride
the deploy as committed `db/migrations/NNNN_name.sql` files: pending
migrations apply before the new code goes live; a failing one fails the
deploy. Never edit an applied migration — add a new one, expanding first.
`prepare()` takes one statement; `bind(...)` fills `?`.

Brand: `brand.json` names the site — head, header, footer, favicon, OG card.
Ship again after changing it. Hosts may badge free sites: fixed bottom UI
you add must offset with `var(--outer-badge-space, 0px)`. Never hide or
restyle `#outer-badge`.

Deploy: prerendered pages plus root `dist/wrangler.json` from the adapter —
`dist/server/wrangler.json` with a server route, else `dist/client` (no
Worker, no `main`). Never hand-write it; never commit `.void-wrangler.jsonc`.

Page text: no strong profanity in page text, seed data, or SQL literals —
the pre-live gate reads them, and a blocked deploy never goes live.
