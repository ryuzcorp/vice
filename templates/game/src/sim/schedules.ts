import { Game } from "./schema"
import { AdvanceTime, CaptureInput, SetupGame, UpdateGame } from "./systems"

/** Spawns the player and the first target. */
export const setupSchedule = Game.Schedule(
  SetupGame,
  Game.Schedule.applyDeferred()
)

/** One fixed update: advance the clock, capture input, move and collect. */
export const updateSchedule = Game.Schedule(
  AdvanceTime,
  CaptureInput,
  UpdateGame,
  Game.Schedule.applyDeferred()
)
