import { useEffect, useRef } from "react"
import { reducedMotion } from "../demos/shared"

const COLUMNS = 13
const ROWS = 9

/** Draws one block. The position is in cells, the size is a part of the cell. */
type Block = (x: number, y: number, size: number, alpha: number) => void
type Figure = { tones: [string, string]; still: number; paint: (block: Block, time: number) => void }

const ease = (value: number) => {
  const part = Math.max(0, Math.min(1, value))
  return part * part * (3 - 2 * part)
}
const cells = Array.from({ length: COLUMNS * ROWS }, (_, index) => [index % COLUMNS, Math.floor(index / COLUMNS)] as const)

// A way that goes up, step by step, to one place.
const steps = [[1, 7], [2, 7], [3, 7], [3, 6], [3, 5], [4, 5], [5, 5], [6, 5], [6, 4], [6, 3], [7, 3], [8, 3], [9, 3], [9, 2], [9, 1], [10, 1]]
const target = [11, 1]

// The same 24 blocks in four arrangements.
const square = Array.from({ length: 49 }, (_, index) => [(index % 7) - 3, Math.floor(index / 7) - 3])
const trials = [
  square.filter(([x, y]) => Math.max(Math.abs(x), Math.abs(y)) === 3),
  square.filter(([x, y]) => Math.abs(x) + Math.abs(y) <= 3 && (x || y)),
  square.filter(([x, y]) => (x + y) % 2 !== 0),
  square.filter(([x, y]) => (Math.abs(x) === 3 || Math.abs(x) === 2) && Math.abs(y) >= 1),
]

const figures: Figure[] = [
  // Intention: among all the places, each step leads to one.
  {
    tones: ["#ff9a4d", "#ff5a36"],
    still: 7,
    paint(block, time) {
      const moment = time % 11
      const leave = 1 - ease((moment - 9.4) / 1.2)
      const arrive = ease((moment - 6) / 0.8) * leave
      for (const [x, y] of cells) block(x, y, 0.3, 0.2)
      steps.forEach(([x, y], index) => {
        const on = ease((moment - 0.4 - index * 0.35) / 0.7) * leave
        block(x, y, 0.3 + 0.42 * on, on)
      })
      block(target[0], target[1], 0.72 + 0.7 * arrive, 1)
    },
  },
  // Care: the last block finds its exact place.
  {
    tones: ["#ff5a7d", "#f0205c"],
    still: 5,
    paint(block, time) {
      const turn = Math.floor(time / 7)
      const moment = time % 7
      const column = [4, 1, 5, 2][turn % 4]
      const away = 1 - ease((moment - 1.6) / 2) + ease((moment - 6) / 1)
      for (const [x, y] of square) {
        const last = y === -3 && x + 3 === column
        const light = Math.exp(-(((x + y + 7 - (moment - 3.6) * 7) / 1.6) ** 2))
        block(x + 6, y + 5 - (last ? away * 1.8 : 0), 0.72 + 0.16 * light, last ? 1 - ease((away - 0.75) * 4) * 0.25 : 0.42 + 0.58 * light)
      }
    },
  },
  // Experimentation: the same blocks, tried in several ways.
  {
    tones: ["#e0409a", "#a42a86"],
    still: 6,
    paint(block, time) {
      const turn = Math.floor(time / 4.6)
      const from = trials[turn % 4]
      const to = trials[(turn + 1) % 4]
      from.forEach(([x, y], index) => {
        const part = ease((time % 4.6 - 1.6 - (index % 8) * 0.12) / 1.9)
        const [nextX, nextY] = to[index]
        block(6 + x + (nextX - x) * part, 4 + y + (nextY - y) * part, 0.72, 0.5 + 0.5 * ((index * 7) % 5) / 4)
      })
    },
  },
  // Real impact: the daily things step aside and leave space for what matters.
  {
    tones: ["#b06bff", "#7a45e6"],
    still: 6,
    paint(block, time) {
      const open = 0.5 - 0.5 * Math.cos((time / 12) * Math.PI * 2)
      for (const [x, y] of cells) {
        const far = Math.hypot((x - 6) * 0.82, y - 4)
        if (!far) continue
        const stay = ease((far - open * 4.1) / 1.3 + 0.5)
        block(x, y, 0.72 * stay, (0.3 + 0.5 * ((x * 5 + y * 3) % 7) / 6) * stay)
      }
      block(6, 4, 0.72 + 1.9 * open, 1)
    },
  },
]

/** One value of Fatto, drawn with the same blocks as the top of the page. */
export default function ValueFigure({ index }: { index: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const element = canvas.current!
    const context = element.getContext("2d")
    if (!context) return
    const { tones, still, paint } = figures[index]
    const stopped = reducedMotion()
    let frame = 0
    let last = 0
    let time = 0
    let cell = 1
    let left = 0
    let top = 0

    const draw = () => {
      context.clearRect(0, 0, element.clientWidth, element.clientHeight)
      context.beginPath()
      paint((x, y, size, alpha) => {
        const side = size * cell
        if (side < 0.3 || alpha <= 0) return
        context.globalAlpha = alpha
        context.beginPath()
        context.roundRect(left + (x + 0.5) * cell - side / 2, top + (y + 0.5) * cell - side / 2, side, side, Math.max(1, side * 0.2))
        context.fill()
      }, stopped ? still : time)
    }
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      if (now - last < 15) return
      time += Math.min(50, now - last) / 1000
      last = now
      draw()
    }
    const measure = () => {
      const width = element.clientWidth
      const height = element.clientHeight
      const density = Math.min(2, window.devicePixelRatio)
      element.width = width * density
      element.height = height * density
      context.setTransform(density, 0, 0, density, 0, 0)
      cell = Math.min(width / COLUMNS, height / ROWS)
      left = (width - cell * COLUMNS) / 2
      top = (height - cell * ROWS) / 2
      const color = context.createLinearGradient(left, height, width - left, 0)
      color.addColorStop(0, tones[0])
      color.addColorStop(1, tones[1])
      context.fillStyle = color
      draw()
    }
    const resize = new ResizeObserver(measure)
    resize.observe(element)
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting && !stopped) frame = requestAnimationFrame(loop)
    })
    observer.observe(element)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
    }
  }, [index])

  return <canvas className="value-figure" ref={canvas} aria-hidden="true" />
}
