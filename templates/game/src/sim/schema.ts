import { Clock, Descriptor, Random, Schema as World } from "@typeonce/ritmo"
import { Schema } from "effect"
import type { InputCapture } from "@typeonce/ritmo-browser"
import { Controls, Keyboard } from "@typeonce/ritmo-browser"

import { codec } from "./codecs"

export const Root = World.defineRoot("Game")

/** One fixed update: 60 per second, shared by the clock and the host loop. */
export const step = Clock.hz(60)
export const Time = Clock.resource("Game/Time", step)

// ── Input ───────────────────────────────────────────────────────────────

export const Actions = Controls.actions({ buttons: ["reset"], vectors: ["move"] })

export const keyBindings = {
  move: Keyboard.vector({
    up: ["w", "ArrowUp"],
    down: ["s", "ArrowDown"],
    left: ["a", "ArrowLeft"],
    right: ["d", "ArrowRight"]
  }),
  reset: ["r"]
} as const

export type KeyboardInput = Keyboard.Actions<typeof keyBindings>

/** One input source built the same way in the browser (live keys) and in tests (scripted keys). */
export const makeControls = (devices: { readonly keyboard: KeyboardInput }) => Actions.merge({ keyboard: devices.keyboard })

type ControlsSource = InputCapture.SourceOf<ReturnType<typeof makeControls>>

export const ControlsInput = Descriptor.Service<ControlsSource>()("Game/Controls")
/** Captured from the controls at the start of each update; never saved. */
export const InputState = Descriptor.TransientResource<InputCapture.SnapshotOf<typeof ControlsInput>>()("Game/InputState")

// ── Components ──────────────────────────────────────────────────────────

/** Board position (x, y) in the 0..100 square, y growing down. */
export const Position = Descriptor.ConstructedComponent(codec(Schema.Struct({ x: Schema.Finite, y: Schema.Finite })))("Game/Position")
export const Player = Descriptor.ConstructedComponent(codec(Schema.Struct({})))("Game/Player")
export const Target = Descriptor.ConstructedComponent(codec(Schema.Struct({})))("Game/Target")

// ── Resources ───────────────────────────────────────────────────────────

/** How many targets the player has collected this run. */
export const Score = Descriptor.ConstructedResource(codec(Schema.Int))("Game/Score")
/** Seeded target placement, kept in the world so a run replays exactly. */
export const Rng = Descriptor.ConstructedResource(Random.codec)("Game/Rng")

const fragment = World.fragment({
  components: { Position, Player, Target },
  requires: [World.requires(Player, Position), World.requires(Target, Position)],
  resources: { Time, InputState, Score, Rng }
})
type FragmentOf = typeof fragment
/** The game's schema by name: type errors print `GameSchema`, not every descriptor. */
export interface GameSchema extends FragmentOf {}
const named: GameSchema = fragment
export const Game = World.bind(named, Root)
export const schema = Game.schema
