# AGENTS.md — game template

A playable Collect game shell: a static Vite + Canvas 2D page on a headless
60 Hz Ritmo simulation. Build what your user asked for on top of it.

Checks: `bun run verify` (types + lint + tests — all three run, always)
before you call anything done; lint is Ritmo-aware oxlint. There is no
formatter. `bun run test` for the sim suite, `bun run dev` to play it,
`bun run build` for the static `dist/`. Without a shell, use your host's
agent tools: they run the same scripts.

Stack: Ilha for components and state, @ilha/ui-sdk for interactive widgets,
coatx recipes for surfaces and controls, StyleX for layout only. Shell
reference: `node_modules/coatx/dist/*.d.ts`,
https://ryuzcorp.com/coatx/llms.txt, https://ui-sdk.dev/llms.txt. No React,
no Tailwind, no other UI kit, no hardcoded colours.

Sim (`src/sim/`): all game rules live here, headless — no DOM, canvas,
timers, `performance.now`, `Date`, or `Math.random`. Change the game by
editing systems/schedules here, codecs in the schema, drawing in
`src/main.ts`, markup in `index.html`.

- Fixed 60 Hz: `Clock.hz(60)` is shared by the `Time` resource, the browser
  `FixedLoop`, and headless tests. The host loop clamps long frames
  (`maxFrameSeconds: 0.25`, `maxStepsPerFrame: 5`).
- Effect Schema component codecs declare component data. Keep codecs finite
  and shared: one schema module owns component shapes; never duplicate them
  in the host or cast around the schema.
- Deterministic by construction: inside `src/sim/` use Ritmo's clock for
  time, Ritmo randomness, and Ritmo ops — never `Date`,
  `performance.now`, `Math.random`, `setTimeout`, or locale APIs.
- Runtime results are checked: `Game.Runtime.make`, `runtime.tick`, and
  `FixedLoop.start` return Results — handle failures (`ok` checks), never
  ignore a failed runtime call.
- No module state in the sim: state lives in the Ritmo runtime and its
  resources/components; keep modules free of mutable top-level state.
- Headless tests drive the same systems through scripted keyboard timelines
  and a test `HostClock`, asserting positions, collection, scoring, and
  reset. Run them with `bun run test`.
- One input path: bind new keys in `keyBindings` and add the matching
  `data-key` touch button, so browser and tests exercise the same actions.

Host (`src/main.ts`): forwards keyboard/touch input into the simulation,
ticks it through `FixedLoop` at the sim's 60 Hz step, paints the
`readGame(runtime)` snapshot with Canvas 2D. Never mutate simulation state
or draw beyond the snapshot; the HUD score comes from the snapshot.

Canvas: the stage is a 1:1 square; resize the backing store from its
rendered rect with a `ResizeObserver`, DPR capped at 2. The arena maps a
100×100 logical space onto the stage with padding. Keep mount points and
their consumers in sync. Publish score changes only; keep animation frames
and drawing outside the reactive UI.

Controls: WASD / arrow keys move, R resets the run and score. Touch pad
moves, the Reset button resets. Collect targets to raise the score.

Files: `index.html` — static canvas in `#stage` and UI mount points.
`src/ui.tsx` — Ilha HUD and touch controls: coatx recipes on @ilha/ui-sdk
parts, StyleX for layout. `src/main.ts` — the host (input, `FixedLoop`,
sizing, drawing). `src/style.css` — SDK and coatx layers, page defaults,
canvas sizing. `.oxlintrc.json` — Ritmo rules for the whole template plus
strict `src/sim/**` overrides. Do not weaken or disable them; fix the code
instead. `package.json` — `dev` (vite), `build` (vite build),
`check`/`verify`, `test` (vitest run). Static and self-contained: no Worker
entry, no server bindings, no network or storage dependency, no examples —
never add `void.config.ts` or Worker assumptions.

Page text: no strong profanity in page text or seed data — pre-live gates
read rendered text, and a blocked deploy never goes live.
