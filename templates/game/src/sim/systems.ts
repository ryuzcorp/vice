import { Clock, Random } from "@typeonce/ritmo"
import { InputCapture } from "@typeonce/ritmo-browser"

import { PlayerQuery, TargetQuery } from "./queries"
import { ControlsInput, Game, InputState, Player, Position, Rng, Score, Target, Time } from "./schema"

/** One fixed update in seconds. */
export const DT = 1 / 60

/** The playfield square: 0..100 on both axes, y growing down. */
export const BOARD_SIZE = 100
export const PLAYER_RADIUS = 2.5
export const TARGET_RADIUS = 2.5
export const PLAYER_SPEED = 30
export const PLAYER_START_X = 50
export const PLAYER_START_Y = 50
export const FIRST_TARGET_X = 75
export const FIRST_TARGET_Y = 50
/** Targets spawn inside this inset from the board edge. */
export const TARGET_MARGIN = 8
export const TARGET_SEED = 0x5eed

const COLLECT_DISTANCE = PLAYER_RADIUS + TARGET_RADIUS
const MIN_TARGET_DISTANCE = 20
const TARGET_ATTEMPTS = 16
const TARGET_MIN = TARGET_MARGIN
const TARGET_SPAN = BOARD_SIZE - TARGET_MARGIN

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

/** Advances the clock; must run before any system that reads Time this tick. */
export const AdvanceTime = Clock.system(Game, { name: "Game/AdvanceTime", resource: Time })

export const CaptureInput = InputCapture.system(Game, {
  name: "Game/CaptureInput",
  source: ControlsInput,
  resource: InputState
})

const playerDraft = Game.Command.spawn(
  [Position, { x: PLAYER_START_X, y: PLAYER_START_Y }],
  [Player, {}]
)

const targetDraft = Game.Command.spawn(
  [Position, { x: FIRST_TARGET_X, y: FIRST_TARGET_Y }],
  [Target, {}]
)

/** Spawns the player at the centre and the first target to its right. */
export const SetupGame = Game.System(
  "Game/SetupGame",
  { commands: Game.System.commands(Game.System.spawns(Player, Target)) },
  ({ commands }) => {
    commands.spawn(playerDraft)
    commands.spawn(targetDraft)
  }
)

/** Moves the player with the movement vector, collects touched targets, and handles reset. */
export const UpdateGame = Game.System(
  "Game/UpdateGame",
  {
    queries: { player: PlayerQuery, target: TargetQuery },
    resources: {
      input: Game.System.readResource(InputState),
      score: Game.System.writeResource(Score),
      rng: Game.System.writeResource(Rng)
    }
  },
  ({ queries, resources }) => {
    const player = queries.player.singleOptional()
    if (!player.ok) return player
    if (!player.value) return
    const target = queries.target.singleOptional()
    if (!target.ok) return target
    if (!target.value) return

    const playerEntity = player.value
    const targetEntity = target.value
    const playerData = queries.player.data
    const targetData = queries.target.data
    const position = playerData.position.get(playerEntity)
    const targetPosition = targetData.position.get(targetEntity)
    const input = resources.input.get()

    if (input.actions.reset.pressed) {
      const wrotePlayer = playerData.position.setRaw(playerEntity, { x: PLAYER_START_X, y: PLAYER_START_Y })
      if (!wrotePlayer.ok) return wrotePlayer
      const wroteTarget = targetData.position.setRaw(targetEntity, { x: FIRST_TARGET_X, y: FIRST_TARGET_Y })
      if (!wroteTarget.ok) return wroteTarget
      const wroteScore = resources.score.setRaw(0)
      if (!wroteScore.ok) return wroteScore
      const wroteRng = resources.rng.setRaw(Random.seed(TARGET_SEED))
      if (!wroteRng.ok) return wroteRng
      return
    }

    const move = input.vectors.move
    const x = clamp(position.x + move.x * PLAYER_SPEED * DT, PLAYER_RADIUS, BOARD_SIZE - PLAYER_RADIUS)
    const y = clamp(position.y + move.y * PLAYER_SPEED * DT, PLAYER_RADIUS, BOARD_SIZE - PLAYER_RADIUS)
    const wrotePlayer = playerData.position.setRaw(playerEntity, { x, y })
    if (!wrotePlayer.ok) return wrotePlayer

    const gapX = targetPosition.x - x
    const gapY = targetPosition.y - y
    if (gapX * gapX + gapY * gapY > COLLECT_DISTANCE * COLLECT_DISTANCE) return

    const wroteScore = resources.score.setRaw(resources.score.get() + 1)
    if (!wroteScore.ok) return wroteScore

    const random = Random.draw(resources.rng)
    let nextX = targetPosition.x
    let nextY = targetPosition.y
    for (let attempt = 0; attempt < TARGET_ATTEMPTS; attempt++) {
      const candidateX = random.range(TARGET_MIN, TARGET_SPAN)
      const candidateY = random.range(TARGET_MIN, TARGET_SPAN)
      nextX = candidateX
      nextY = candidateY
      const toPlayerX = candidateX - x
      const toPlayerY = candidateY - y
      if (toPlayerX * toPlayerX + toPlayerY * toPlayerY >= MIN_TARGET_DISTANCE * MIN_TARGET_DISTANCE) break
    }
    const toPlayerX = nextX - x
    const toPlayerY = nextY - y
    if (toPlayerX * toPlayerX + toPlayerY * toPlayerY < MIN_TARGET_DISTANCE * MIN_TARGET_DISTANCE) {
      // All random attempts landed near the player: put the target in the far quadrant.
      nextX = x < BOARD_SIZE / 2 ? TARGET_SPAN : TARGET_MIN
      nextY = y < BOARD_SIZE / 2 ? TARGET_SPAN : TARGET_MIN
    }
    const wroteTarget = targetData.position.setRaw(targetEntity, { x: nextX, y: nextY })
    if (!wroteTarget.ok) return wroteTarget
  }
)
