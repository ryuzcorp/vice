/**
 * Browser host for the game template: binds the keyboard to the headless
 * Ritmo simulation, runs it through the fixed 60 Hz loop, and paints the
 * board with Canvas 2D. All rules live in `src/sim`; this file only reads
 * `readGame(runtime)` and draws it. The static shell keeps the canvas in
 * HTML; the HUD and touch pad are reactive Ilha islands mounted into their
 * roots (see `src/ui.tsx`).
 */
import * as FixedLoop from "@typeonce/ritmo/FixedLoop"
import { BrowserHostClock, BrowserTickSource, Keyboard } from "@typeonce/ritmo-browser"

import { mountGameUi } from "./ui"
import { layout } from "./layout"
import { createSimulation, keyBindings, readGame, step } from "./sim/simulation"

const canvas = document.getElementById("game")
const stage = document.getElementById("stage")
if (!(canvas instanceof HTMLCanvasElement) || !(stage instanceof HTMLElement)) {
  throw new Error("Game page is missing its canvas or stage")
}
const ctx = canvas.getContext("2d")
if (ctx === null) throw new Error("Canvas 2D is unavailable")

// Add the compiled layout classes to the static shell while keeping the
// semantic class names in `index.html` for selectors and hooks.
const addClasses = (el: Element | null, classNames: string) => {
  if (el === null) return
  const current = el.getAttribute("class")
  el.setAttribute("class", current ? `${current} ${classNames}` : classNames)
}

addClasses(document.getElementById("app"), layout.app)
addClasses(document.getElementById("hud"), layout.hud)
addClasses(document.querySelector(".stage-wrap"), layout.stageWrap)
addClasses(stage, layout.stage)
addClasses(document.getElementById("touch"), layout.touch)
addClasses(document.querySelector(".hint"), layout.hint)
addClasses(document.querySelector(".hint-keyboard"), layout.hintKeyboard)
addClasses(document.querySelector(".hint-touch"), layout.hintTouch)

const keyboard = Keyboard.actions(window, keyBindings)
const made = createSimulation({ keyboard, hostClock: BrowserHostClock.make(window) })
if (!made.ok) {
  console.error("Game runtime failed to start", made.error)
  throw new Error("Game runtime failed to start")
}
const { runtime, setup, update: updateSchedule } = made.value
const booted = runtime.tick(setup)
if (!booted.ok) {
  console.error("Game setup failed", booted.error)
  throw new Error("Game setup failed")
}

// ── Input: reset replays the same key the sim binds; touch replays bound keys ──

const reset = () => {
  window.dispatchEvent(new KeyboardEvent("keydown", { key: "r" }))
  window.dispatchEvent(new KeyboardEvent("keyup", { key: "r" }))
}

const gameUi = mountGameUi(reset)

// ── Canvas sizing and drawing ────────────────────────────────────────────

let viewWidth = 1
let viewHeight = 1
let shownScore = -1

const resize = () => {
  const rect = stage.getBoundingClientRect()
  viewWidth = Math.max(1, rect.width)
  viewHeight = Math.max(1, rect.height)
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.max(1, Math.round(viewWidth * dpr))
  canvas.height = Math.max(1, Math.round(viewHeight * dpr))
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}

const observer = new ResizeObserver(resize)
observer.observe(stage)
resize()

const TAU = Math.PI * 2

const draw = () => {
  const game = readGame(runtime)
  if (game.score !== shownScore) {
    shownScore = game.score
    gameUi.setScore(game.score)
  }

  const w = viewWidth
  const h = viewHeight
  const size = Math.min(w, h)
  const pad = size * 0.05
  const arenaSize = size - pad * 2
  const arenaX = (w - arenaSize) / 2
  const arenaY = (h - arenaSize) / 2
  const unit = arenaSize / 100
  const px = (x: number) => arenaX + x * unit
  const py = (y: number) => arenaY + y * unit

  ctx.clearRect(0, 0, w, h)

  const backdrop = ctx.createLinearGradient(0, 0, w, h)
  backdrop.addColorStop(0, "#101925")
  backdrop.addColorStop(1, "#080c12")
  ctx.fillStyle = backdrop
  ctx.fillRect(0, 0, w, h)

  const radius = Math.min(arenaSize * 0.055, 22)
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(arenaX, arenaY, arenaSize, arenaSize, radius)
  const arenaFill = ctx.createLinearGradient(arenaX, arenaY, arenaX + arenaSize, arenaY + arenaSize)
  arenaFill.addColorStop(0, "#111b28")
  arenaFill.addColorStop(1, "#0b1119")
  ctx.fillStyle = arenaFill
  ctx.fill()
  ctx.strokeStyle = "rgba(148, 179, 214, 0.16)"
  ctx.lineWidth = 1
  ctx.stroke()
  ctx.clip()

  // 10-unit grid; every fifth line is stronger.
  ctx.lineWidth = 1
  for (let i = 0; i <= 100; i += 10) {
    const major = i % 50 === 0
    ctx.strokeStyle = major ? "rgba(148, 179, 214, 0.14)" : "rgba(148, 179, 214, 0.06)"
    const gx = px(i)
    ctx.beginPath()
    ctx.moveTo(gx, arenaY)
    ctx.lineTo(gx, arenaY + arenaSize)
    ctx.stroke()
    const gy = py(i)
    ctx.beginPath()
    ctx.moveTo(arenaX, gy)
    ctx.lineTo(arenaX + arenaSize, gy)
    ctx.stroke()
  }

  const playerX = px(game.x)
  const playerY = py(game.y)
  const targetX = px(game.targetX)
  const targetY = py(game.targetY)

  ctx.save()
  ctx.strokeStyle = "rgba(246, 197, 107, 0.24)"
  ctx.lineWidth = Math.max(1, size * 0.0035)
  ctx.setLineDash([size * 0.012, size * 0.014])
  ctx.beginPath()
  ctx.moveTo(playerX, playerY)
  ctx.lineTo(targetX, targetY)
  ctx.stroke()
  ctx.restore()

  // Target: pulsing ring, glow, and centre dot.
  const phase = (performance.now() / 1000) * 3.6
  const pulse = (Math.sin(phase) + 1) / 2
  const targetR = unit * 3.2
  const glowR = unit * 14
  const glow = ctx.createRadialGradient(targetX, targetY, 0, targetX, targetY, glowR)
  glow.addColorStop(0, `rgba(246, 197, 107, ${0.2 + pulse * 0.1})`)
  glow.addColorStop(1, "rgba(246, 197, 107, 0)")
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(targetX, targetY, glowR, 0, TAU)
  ctx.fill()

  ctx.beginPath()
  ctx.arc(targetX, targetY, targetR + pulse * unit * 5, 0, TAU)
  ctx.strokeStyle = `rgba(246, 197, 107, ${0.4 * (1 - pulse)})`
  ctx.lineWidth = Math.max(1, unit * 0.45)
  ctx.stroke()

  ctx.beginPath()
  ctx.arc(targetX, targetY, targetR, 0, TAU)
  ctx.strokeStyle = "#f6c56b"
  ctx.lineWidth = Math.max(1.5, unit * 0.55)
  ctx.stroke()

  ctx.beginPath()
  ctx.arc(targetX, targetY, targetR * 0.34, 0, TAU)
  ctx.fillStyle = "#f6c56b"
  ctx.fill()

  // Player: rounded square with a soft glow and a crisp highlight edge.
  const half = unit * 3.4
  const corner = unit * 1.15
  ctx.save()
  ctx.shadowColor = "rgba(110, 231, 200, 0.65)"
  ctx.shadowBlur = size * 0.035
  ctx.shadowOffsetY = size * 0.008
  const playerFill = ctx.createLinearGradient(playerX - half, playerY - half, playerX + half, playerY + half)
  playerFill.addColorStop(0, "#9af5df")
  playerFill.addColorStop(1, "#2fcfaa")
  ctx.fillStyle = playerFill
  ctx.beginPath()
  ctx.roundRect(playerX - half, playerY - half, half * 2, half * 2, corner)
  ctx.fill()
  ctx.restore()

  ctx.strokeStyle = "rgba(255, 255, 255, 0.35)"
  ctx.lineWidth = Math.max(1, unit * 0.28)
  ctx.beginPath()
  ctx.roundRect(playerX - half, playerY - half, half * 2, half * 2, corner)
  ctx.stroke()

  ctx.restore()
}

// ── Fixed 60 Hz loop ─────────────────────────────────────────────────────

const started = FixedLoop.start({
  source: BrowserTickSource.make(window),
  step,
  maxFrameSeconds: 0.25,
  maxStepsPerFrame: 5,
  update: () => runtime.tick(updateSchedule),
  render: () => draw(),
  onFailure: (failure) => console.error("Game loop stopped", failure)
})
if (!started.ok) console.error("Game loop failed to start", started.error)
