/**
 * The game's simulation without a browser: the same schedules a host ticks,
 * over one input source (live keys in the page, scripted keys in tests).
 *
 * ```ts
 * const keyboard = Keyboard.scripted(keyBindings, [{ frame: 0, press: ["move.right"] }])
 * const made = createSimulation({ keyboard, hostClock: HostClock.test() })
 * if (made.ok) {
 *   const { runtime, setup, update } = made.value
 *   if (!runtime.tick(setup).ok) throw new Error("setup failed")
 *   if (!runtime.tick(update).ok) throw new Error("update failed")
 * }
 * ```
 */
import { Clock, Debug, HostClock, Inspector, Query, Random } from "@typeonce/ritmo"
import { Keyboard } from "@typeonce/ritmo-browser"

import { PlayerViewQuery, TargetViewQuery } from "./queries"
import { Actions, ControlsInput, Game, keyBindings, makeControls, Score, step } from "./schema"
import type { KeyboardInput } from "./schema"
import { setupSchedule, updateSchedule } from "./schedules"
import { FIRST_TARGET_X, FIRST_TARGET_Y, PLAYER_START_X, PLAYER_START_Y, TARGET_SEED } from "./systems"

export { keyBindings, step } from "./schema"
export { setupSchedule, updateSchedule } from "./schedules"

export interface SimulationOptions {
  readonly keyboard: KeyboardInput
  /** Host time for debug traces; defaults to `HostClock.standard`. */
  readonly hostClock?: HostClock.HostClock
}

/** Every resource's first value, shared by the browser host and headless tests. */
export const initialResources = () => ({
  Time: Clock.start(step),
  InputState: Actions.idle({ keyboard: Keyboard.idle(keyBindings) }),
  Score: 0,
  Rng: Random.seed(TARGET_SEED)
} as const)

export const createSimulation = (options: SimulationOptions) => {
  const made = Game.Runtime.make({
    services: Game.Runtime.services(
      Game.Runtime.service(ControlsInput, makeControls({ keyboard: options.keyboard }))
    ),
    resources: initialResources(),
    debug: Debug.enable({ hostClock: options.hostClock ?? HostClock.standard })
  })
  if (!made.ok) return made
  const runtime = made.value
  runtime.debug.nameSchedules({ setup: setupSchedule, update: updateSchedule })
  return { ok: true as const, value: { runtime, setup: setupSchedule, update: updateSchedule } }
}

export interface GameState {
  readonly x: number
  readonly y: number
  readonly targetX: number
  readonly targetY: number
  readonly score: number
}

const GameView = Game.Inspector(
  "Game/GameView",
  {
    queries: { player: PlayerViewQuery, target: TargetViewQuery },
    resources: { score: Game.System.readResource(Score) }
  },
  ({ queries, resources }) => {
    const player = Query.rows(queries.player)[0]?.values.position ?? { x: PLAYER_START_X, y: PLAYER_START_Y }
    const target = Query.rows(queries.target)[0]?.values.position ?? { x: FIRST_TARGET_X, y: FIRST_TARGET_Y }
    return {
      x: player.x,
      y: player.y,
      targetX: target.x,
      targetY: target.y,
      score: resources.score.get()
    }
  }
)

/** The runtime returned by `createSimulation`. */
export type GameRuntimeReader = Extract<ReturnType<typeof createSimulation>, { readonly ok: true }>["value"]["runtime"]

/** Reads the host-facing snapshot of the world. */
export const readGame = (runtime: GameRuntimeReader): GameState => Inspector.run(runtime, GameView)
