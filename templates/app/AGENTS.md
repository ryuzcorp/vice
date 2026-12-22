# AGENTS.md — app template

Checks: `bun run verify` (types + lint + tests — all three run, always)
before you call anything done. `bun run check` is a format check plus
`verify`; it does not build. Formatting is `vp fmt` (shell only).
`bun run dev` to look, `bun run build` + `bun run preview` for prod.
Without a shell, use host agent tools: they run the same scripts.

Stack: Ilha for components and state, @ilha/ui-sdk for interactive widgets,
coatx recipes for surfaces and controls, StyleX for layout only. Component
reference for shell users: `node_modules/coatx/dist/*.d.ts`,
https://ryuzcorp.com/coatx/llms.txt, https://ui-sdk.dev/llms.txt (hosts may
serve these as docs topics instead). No React, no Tailwind, no other UI kit,
no hardcoded colours; the template's base stylesheets stay.

Ilha: components are functions returning JSX. Primitives are order-based —
call `atom`/`watch` at the top level, in the same order every render, never
in `if`, loops, callbacks, or after `await`. Lowercase DOM names (`onclick`,
`class`); `key` on components from `.map()`; never JSX in atoms.

```tsx
import { atom, watch } from "ilha";

export default function Counter({ start = 0 }: { start?: number }) {
  const count = atom(start);
  watch.once(() => {});
  return (
    <button type="button" onclick={() => count.update((n) => n + 1)}>
      {count}
    </button>
  );
}
```

Test with `renderHtml` from `ilha/test`. `vp test` preloads
`test-setup.ts`, which stubs `stylex.create` to the identity — assert
markup, never compiled class names.

Routes: a page is one route file plus one line in `pages/_nav.ts` (header,
sidebar, phone tab bar). Nav icons are Lucide nodes — pick a name from
https://lucide.dev/icons and import it in `pages/_nav.ts`. Rename or
rebrand only in `brand.json`.

Void: a loader reading D1 plus one action with an `intent` per form, one
`useForm` per form. `422` with `{ errors: { field } }` fills the form's
errors. `Link` navigates without a reload. `Effect` runs in loaders/actions
only — never in components.

Head: page `title` is the short page name only (`Home`, `Settings`);
`void.config.ts` already appends `| <app name>` through `titleTemplate`, so
repeating the app name doubles it in the browser tab.

Styling: coatx recipes for surfaces (`button()`, `card()`…); one recipe
class per @ilha/ui-sdk part with static strings, so SSR matches hydration;
small `stylex.create` blocks for layout. Palette from `coatx/tokens.stylex`
— never hardcoded hex outside `brand.json`. `theme("dark")` on `<html>`;
an inline script restores the saved mode before first paint. Cascade in
`layout.tsx` must stay ordered: `ui-sdk-layer.css` (declares
`@layer ui-sdk, coatx`) → `coatx-layer.css` → `app.css` → app StyleX atoms.
Faint text is `cardDescription()` or `colors.mutedForeground`.

Phones first: every page must work at 360px. Keep `charset` + `viewport`
first in `head`; stack by default, spread out from `40rem`/`64rem` up; no
fixed widths wider than the screen; `2.75rem` tap targets, `100dvh`.

D1: `env.DB` is provisioned on first deploy. Schema changes ride the deploy
as committed `db/migrations/NNNN_name.sql` files (`void db generate`):
pending migrations apply before the new code goes live; a failing one fails
the deploy. Never edit an applied migration — add a new one, expanding
first. `prepare()` takes one statement; `bind(...)` fills `?`.

cello: no module-scope state across requests; `fetch` handlers only. No
Workers AI, Vectorize, or Cache bindings. No outbound traffic to loopback,
private ranges, link-local, or metadata addresses; SMTP ports 25/465/587 are
blocked — send mail through an HTTP API with a secret. Stream large
downloads instead of buffering them.

Durable Objects: declare classes under `durable_objects` in
`void.config.ts`, and expose `GET /do/<scope>?read=1` as a small read-only
JSON snapshot (`idFromName(scope)`; 404 unknown scopes; under 5 s).

PWA: `vite-plugin-pwa` owns the manifest, service worker, and icons, built
from the brand icon into `dist/client/`. Never `navigateFallback` or
precached HTML: navigations hit the network so reloads show fresh D1 data.

Brand: `brand.json` names the app — head, manifest, header/footer, tokens,
favicon. Rebuild after changing it. Hosts may badge free apps: keep fixed
bottom UI clear with `var(--outer-badge-space, 0px)`; never hide or restyle
the badge.

Files: `pages/index.tsx` → `/` (`_`-prefixed files are helpers, never
routes). `index.server.ts` — head tags, loaders, actions. `_theme.ts` —
modes, persistence, brand overrides. `_pwa.ts` — SW registration, install
prompt. `ui-sdk-layer.css` → `coatx-layer.css` → `app.css` — the cascade.
`void.config.ts` — Worker name, head, bindings. `scripts/brand.mjs` — draws
`public/favicon.svg`; never commit generated icons.

Page text: no strong profanity in page text, seed data, or SQL literals —
the pre-live gate reads them, and a blocked deploy never goes live.
