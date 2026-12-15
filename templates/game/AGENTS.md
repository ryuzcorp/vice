# AGENTS.md

## Start here

This is a playable Collect game shell — a static Vite + Canvas 2D page with
a headless 60 Hz Ritmo simulation. Build what your user asked for on top of
it; there is no demo to delete.

- All game rules live in `src/sim/` and stay headless (no DOM, canvas, timers,
  `performance.now`, `Date`, or `Math.random`). The sim exposes
  `createSimulation`, `readGame`, `keyBindings`, and `step`.
- `src/main.ts` is only the browser host: it forwards keyboard/touch input
  into the simulation, ticks it through `FixedLoop` at the sim's 60 Hz step,
  and paints the snapshot from `readGame(runtime)` with Canvas 2D. Never
  mutate simulation state from the host.
- Change the game by editing systems/schedules in `src/sim/`, component
  codecs in the schema, and the drawing in `src/main.ts` / markup in
  `index.html` as needed.
- Checks: `bun run check` (typecheck, Ritmo-aware oxlint, Vitest) before you
  call anything done; `bun run test` for the sim suite, `bun run dev` to play
  it, `bun run build` for the static `dist/`. If your host gives you tools
  instead of a shell (Outer's MCP `check`, `commit`, `ship`), use those: they
  run the same scripts, and the host's own rules above this guide win.

## Files

- `index.html` — static canvas inside `#stage` and UI mount points.
- `src/ui.tsx` — Ilha HUD and touch controls. Apply coatx recipes to
  `@ilha/ui-sdk` parts and use StyleX for layout. Publish score changes
  only; keep animation frames and drawing outside the reactive UI.
- `src/main.ts` — browser host: `Keyboard.actions(window, keyBindings)`,
  `BrowserHostClock` / `BrowserTickSource`, `FixedLoop.start` with `step`,
  `runtime.tick(updateSchedule)`, `readGame(runtime)`, ResizeObserver sizing
  (DPR capped at 2), and Canvas 2D drawing. Touch buttons replay keydown /
  keyup events for their `data-key`; the Reset button taps `r`. Releases
  fire on pointer up/cancel/lost capture and window blur.
- `src/sim/` — headless simulation modules: Effect Schema component codecs,
  descriptors/components, systems, schedules, `createSimulation` (wired with
  live or scripted `Keyboard` input and a `HostClock`), `readGame` snapshot
  for the host, and Vitest tests.
- `src/style.css` — SDK and coatx layers, page defaults and canvas sizing.
- `.oxlintrc.json` — enables the Ritmo oxlint plugin rules for the whole
  template and strict `src/sim/**` overrides. Do not weaken or disable them;
  fix the code instead.
- `package.json` — scripts: `dev` (vite), `build` (vite build), `check`
  (`tsc --noEmit && oxlint && vitest run`), `test` (`vitest run`).
- `tsconfig.json` — DOM + ES2023, strict, bundler resolution.

## Controls

- **WASD / arrow keys** move the player square in the arena.
- **R** resets the run and score.
- **Touch pad** moves; the Reset button resets. Keyboard and touch share the
  same `keyBindings` and simulation input device.

Collect targets to raise the score. The HUD score comes from the simulation
snapshot, not from host state.

## Ritmo simulation

- **Fixed 60 Hz.** The step is `Clock.hz(60)`, shared by the `Time` resource,
  the browser `FixedLoop`, and headless tests. The host loop clamps long
  frames (`maxFrameSeconds: 0.25`, `maxStepsPerFrame: 5`).
- **Effect Schema component codecs.** Component data is declared with
  `effect`'s Schema through Ritmo descriptors.
  Keep codecs finite and shared: one schema module owns component shapes;
  never duplicate them in the host or cast around the schema.
- **Deterministic by construction.** Inside `src/sim/` use Ritmo's clock for
  time, Ritmo randomness for random choices, and Ritmo ops for math — never
  `Date`, `performance.now`, `Math.random`, `setTimeout`, or locale APIs.
  The sim overrides in `.oxlintrc.json` enforce this; keep them on.
- **Runtime results are checked.** `Game.Runtime.make`, `runtime.tick`, and
  `FixedLoop.start` return Result values — handle failures (`ok` checks) and
  report them; never ignore a failed runtime call. The oxlint
  `ritmo/handle-runtime-result` rule enforces it.
- **No module state in the sim.** Runtime state lives in the Ritmo runtime
  and its resources/components; keep modules free of mutable top-level state.
- **Headless tests.** Tests drive the same systems through scripted keyboard
  timelines (`Keyboard.scripted(keyBindings, [...])`) and a test `HostClock`,
  asserting positions, target collection, scoring, and reset. Run them with
  `bun run test`.
- **One input path.** Bind new keys in `keyBindings` and add the matching
  `data-key` touch button (or UI) so browser and tests exercise the same
  actions. Reset is bound to `r`.

## Host and canvas

- **The host reads, never writes.** Draw only what `readGame(runtime)`
  returns (player position, target position, score, and any view fields you
  add to the snapshot).
- **Canvas sizing.** The stage is a 1:1 square; resize the backing store
  from its rendered rect with a `ResizeObserver` and cap DPR at 2. The arena
  maps a 100×100 logical space onto the stage with padding.
- **Keep DOM contracts.** Update mount points and their consumers together.
- **Static and self-contained.** No Worker entry, no server bindings, no
  network or storage dependency, no examples. `bun run build` emits a static
  `dist/` (HTML, CSS, JS, assets); do not add `void.config.ts` or Worker
  assumptions to this template.

## Page text

No strong profanity in page text or seed data — pre-live gates read rendered
text, and a blocked deploy never goes live.
