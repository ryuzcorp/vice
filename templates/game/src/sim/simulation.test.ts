import { HostClock } from "@typeonce/ritmo"
import { Keyboard } from "@typeonce/ritmo-browser"
import { describe, expect, it } from "vitest"

import { keyBindings } from "./schema"
import { createSimulation, readGame } from "./simulation"
import { FIRST_TARGET_X, FIRST_TARGET_Y, PLAYER_RADIUS, PLAYER_START_X, PLAYER_START_Y } from "./systems"

type Timeline = Keyboard.Timeline<typeof keyBindings>
type Direction = "move.up" | "move.down" | "move.left" | "move.right"

const start = (timeline: Timeline = []) => {
  const made = createSimulation({
    keyboard: Keyboard.scripted(keyBindings, timeline),
    hostClock: HostClock.test()
  })
  if (!made.ok) throw new Error("simulation failed to start")
  const { runtime, setup, update } = made.value
  expect(runtime.tick(setup).ok).toBe(true)
  const step = (frames: number) => {
    for (let frame = 0; frame < frames; frame++) {
      expect(runtime.tick(update).ok).toBe(true)
    }
  }
  return { runtime, step }
}

const isInsideBoard = (value: number) => value >= 0 && value <= 100

describe("game simulation", () => {
  it("starts with the player centred and the first target to its right", () => {
    const { runtime } = start()
    expect(readGame(runtime)).toEqual({
      x: 50,
      y: 50,
      targetX: 75,
      targetY: 50,
      score: 0
    })
  })

  it("moves the player in every direction with the movement vector", () => {
    const cases: ReadonlyArray<readonly [Direction, number, number]> = [
      ["move.right", 15, 0],
      ["move.left", -15, 0],
      ["move.down", 0, 15],
      ["move.up", 0, -15]
    ]
    for (const [action, expectedX, expectedY] of cases) {
      const { runtime, step } = start([{ frame: 0, press: [action] }])
      step(30)
      const view = readGame(runtime)
      expect(view.x).toBeCloseTo(PLAYER_START_X + expectedX, 5)
      expect(view.y).toBeCloseTo(PLAYER_START_Y + expectedY, 5)
      expect(view.score).toBe(0)
    }
  })

  it("does not move faster on a diagonal", () => {
    const { runtime, step } = start([{ frame: 0, press: ["move.right", "move.down"] }])
    step(30)
    const view = readGame(runtime)
    const dx = view.x - PLAYER_START_X
    const dy = view.y - PLAYER_START_Y
    expect(Math.sqrt(dx * dx + dy * dy)).toBeCloseTo(15, 4)
  })

  it("collects the first target and places the next one away from the player", () => {
    const { runtime, step } = start([{ frame: 0, press: ["move.right"] }])
    step(40)
    const view = readGame(runtime)
    expect(view.score).toBe(1)
    expect(view.x).toBeCloseTo(70, 5)
    expect(view.targetX === FIRST_TARGET_X && view.targetY === FIRST_TARGET_Y).toBe(false)
    expect(isInsideBoard(view.targetX)).toBe(true)
    expect(isInsideBoard(view.targetY)).toBe(true)
    const gapX = view.targetX - view.x
    const gapY = view.targetY - view.y
    expect(gapX * gapX + gapY * gapY).toBeGreaterThan(15 * 15)
  })

  it("steers to successive targets and increments the score", () => {
    const first = start([{ frame: 0, press: ["move.right"] }])
    first.step(40)
    const afterFirst = readGame(first.runtime)
    expect(afterFirst.score).toBe(1)

    const timeline: Array<Keyboard.TimelineEntry<typeof keyBindings>> = [{ frame: 0, press: ["move.right"] }]
    const held = new Set<Direction>(["move.right"])
    const plan = (frame: number, wanted: Direction | null) => {
      const press: Array<Direction> = []
      const release: Array<Direction> = []
      if (wanted !== null && !held.has(wanted)) press.push(wanted)
      for (const action of held) {
        if (action !== wanted) release.push(action)
      }
      held.clear()
      if (wanted !== null) held.add(wanted)
      if (press.length > 0 || release.length > 0) {
        timeline.push({
          frame,
          ...(press.length > 0 ? { press } : {}),
          ...(release.length > 0 ? { release } : {})
        })
      }
    }

    const dx = afterFirst.targetX - afterFirst.x
    const dy = afterFirst.targetY - afterFirst.y
    const framesX = Math.round(Math.abs(dx) / 0.5)
    const framesY = Math.round(Math.abs(dy) / 0.5)
    const horizontal: Direction | null = framesX > 0 ? (dx > 0 ? "move.right" : "move.left") : null
    const vertical: Direction | null = framesY > 0 ? (dy > 0 ? "move.down" : "move.up") : null
    plan(40, framesX > 0 ? horizontal : vertical)
    if (framesX > 0 && framesY > 0) plan(40 + framesX, vertical)

    const second = start(timeline)
    second.step(40 + framesX + framesY)
    const view = readGame(second.runtime)
    expect(view.score).toBe(2)
    expect(isInsideBoard(view.targetX)).toBe(true)
    expect(isInsideBoard(view.targetY)).toBe(true)
    const gapX = view.targetX - view.x
    const gapY = view.targetY - view.y
    expect(gapX * gapX + gapY * gapY).toBeGreaterThan(15 * 15)
  })

  it("resets the player, target, score, and target sequence with R", () => {
    const timeline: Timeline = [
      { frame: 0, press: ["move.right"] },
      { frame: 40, release: ["move.right"], press: ["reset"] },
      { frame: 41, release: ["reset"], press: ["move.right"] }
    ]
    const { runtime, step } = start(timeline)
    step(40)
    expect(readGame(runtime).score).toBe(1)
    step(1)
    expect(readGame(runtime)).toEqual({
      x: 50,
      y: 50,
      targetX: 75,
      targetY: 50,
      score: 0
    })
    step(40)
    const afterReset = readGame(runtime)
    expect(afterReset.score).toBe(1)
    // The seed is reset too: collecting the first target again lands on the same next target.
    const fresh = start([{ frame: 0, press: ["move.right"] }])
    fresh.step(40)
    const freshView = readGame(fresh.runtime)
    expect(afterReset.targetX).toBe(freshView.targetX)
    expect(afterReset.targetY).toBe(freshView.targetY)
  })

  it("clamps the player inside the 0..100 square", () => {
    const upLeft = start([{ frame: 0, press: ["move.left", "move.up"] }])
    upLeft.step(300)
    const topLeft = readGame(upLeft.runtime)
    expect(topLeft.x).toBeCloseTo(PLAYER_RADIUS, 5)
    expect(topLeft.y).toBeCloseTo(PLAYER_RADIUS, 5)
    expect(topLeft.score).toBe(0)

    const downRight = start([{ frame: 0, press: ["move.right", "move.down"] }])
    downRight.step(300)
    const bottomRight = readGame(downRight.runtime)
    expect(bottomRight.x).toBeCloseTo(100 - PLAYER_RADIUS, 5)
    expect(bottomRight.y).toBeCloseTo(100 - PLAYER_RADIUS, 5)
    expect(bottomRight.score).toBe(0)
  })
})
