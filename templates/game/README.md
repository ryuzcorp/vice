# VICE Game

A [VICE](https://github.com/ryuzcorp/vice) game template: a static
[Vite](https://vite.dev) + Canvas 2D game running a headless 60 Hz
[Ritmo](https://ritmo.typeonce.dev) simulation with Effect Schema component
codecs, keyboard and touch controls. No Worker, no bindings, no examples.

Every game starts as a copy of this template. Agents change code with file
edits — there is no `git push to deploy`. The host installs and builds
(`bun install` + `bun run build`); the result is a static `dist/`.

Pick this template for small 2D canvas games with deterministic simulation
rules. Pick `app` for accounts, live state or databases, and `website` for
content sites.

## Controls

- **WASD / arrow keys** — move the player square around the arena.
- **R** — reset the run and score.
- **Touch pad and Reset button** — same actions on touch screens; the pad
  replays the bound keys into the same input device, so the simulation sees
  one input path everywhere.

Collect the glowing targets to score.

## Local development

```sh
bun install
bun run dev        # Vite dev server
bun run check      # typecheck + oxlint (Ritmo rules) + tests
bun run test       # Vitest (headless simulation tests)
bun run build      # static production build → dist/
```

## Files

- `index.html` — the `#game` canvas inside `#stage` and UI mount points.
- `src/ui.tsx` — Ilha score display, Reset and touch controls using
  `@ilha/ui-sdk` buttons, coatx recipes and StyleX layout. The HUD receives
  score changes, not animation frames.
- `src/main.ts` — browser host: binds `Keyboard` to the shared `keyBindings`,
  runs `createSimulation` through `FixedLoop` at the simulation's 60 Hz step,
  reads `readGame(runtime)` and paints the board with Canvas 2D. It never
  writes simulation state.
- `src/sim/` — the headless simulation: Effect Schema component codecs,
  `Clock.hz(60)` step and time resource, input bindings, systems and
  schedules, `createSimulation` / `readGame` exports, and Vitest tests
  driving scripted keyboard timelines through the same systems.
- `src/style.css` — UI SDK and coatx layers, page defaults and canvas sizing.
- `.oxlintrc.json` — enables `@typeonce/oxlint-plugin-ritmo` with the strict
  `src/sim/**` overrides (clock for time, random for randomness, ops for
  math, headless simulation, no module state, no float timers, and more).
- `package.json` / `tsconfig.json` — scripts and compiler settings.

## Simulation and rendering

- **Fixed 60 Hz step.** `Clock.hz(60)` is shared by the host loop and the
  headless tests. The host loop clamps long frames (`maxFrameSeconds: 0.25`,
  `maxStepsPerFrame: 5`) so a background tab cannot spiral.
- **Effect Schema codecs.** Component shapes are declared with `effect`'s
  Schema through Ritmo descriptors, keeping one schema contract for the
  runtime and tests.
- **Deterministic rules.** Time, randomness and math inside `src/sim/` come
  from Ritmo resources/ops rather than `Date`, `performance.now`, or
  `Math.random`, and the simulation imports nothing from the DOM. Tests
  build the same runtime with `Keyboard.scripted(...)` and a test
  `HostClock`.
- **Canvas host.** `src/main.ts` resizes the backing store to the stage and
  caps device pixel ratio at 2, draws a 100-unit arena with Canvas 2D, and
  updates the HUD score from the simulation snapshot. Touch controls
  dispatch the same key events the keyboard binds, including pointer capture
  and release on blur.

## Stack

| Piece                        | Version |
| ---------------------------- | ------- |
| @typeonce/ritmo              | 0.30.0  |
| @typeonce/ritmo-browser      | 0.30.0  |
| effect                       | ^4.2.1  |
| ilha                         | ^0.17.4 |
| @ilha/ui-sdk                 | 0.1.0-beta.3 |
| @ui-sdk/core                 | 0.1.0-beta.25 |
| coatx                        | ^0.1.0-beta.3 |
| @stylexjs/stylex             | ^0.19.2 |
| @typeonce/oxlint-plugin-ritmo | 0.30.0 |
| oxlint                       | ^1.98.0 |
| typescript                   | ^7.1.2  |
| vite                         | ^8.4.4  |
| vitest                       | ^5.1.2  |

## License

[MIT-0](./LICENSE): copy it into your game, no attribution needed.
