import { useEffect, useRef } from "react"
import type { Division } from "../content"
import { reducedMotion } from "../demos/shared"

export type DrawingName = Division | "about"

type Space = {
  width: number
  height: number
  /** How high the drawing can go at a point, from 0 (left) to the width: tall on the sides, low under the title. */
  reach: (x: number) => number
}
type Paint = (context: CanvasRenderingContext2D, space: Space, time: number) => void

const chance = (index: number, seed: number) => Math.abs(Math.sin(index * 127.1 + seed * 311.7) * 43758.5453) % 1
/** Everything grows from the ground when the page opens, from the left to the right. */
const growth = (time: number, place: number, own = 0) => 1 - (1 - Math.max(0, Math.min(1, (time - place * 0.35 - own * 0.35) / 1.1))) ** 4
const across = (context: CanvasRenderingContext2D, width: number, tones: string[]) => {
  const gradient = context.createLinearGradient(0, 0, width, 0)
  tones.forEach((tone, index) => gradient.addColorStop(index / (tones.length - 1), tone))
  return gradient
}
const characters = Array.from("fatto{}[]<>/=+*01;:.")

const drawings: Record<DrawingName, Paint> = {
  // A web: threads in two directions, tied by dots.
  web(context, { width, height, reach }, time) {
    const gap = 27
    const rows = 11
    const columns = Math.ceil(width / gap) + 1
    const knots = Array.from({ length: columns + 1 }, (_, column) => Array.from({ length: rows + 1 }, (_, row) => {
      const x = (column - 0.5) * gap
      const part = row / rows
      const tall = reach(x) * growth(time, x / width)
      return {
        x: x + Math.sin(part * 4 + column * 0.35 - time * 0.45) * 9 * part,
        y: height - tall * part * (0.9 + 0.1 * Math.sin(column * 0.42 + time * 0.5)) + Math.sin(column * 0.3 + row * 0.7 + time * 0.6) * 0.03 * tall,
      }
    }))
    context.strokeStyle = context.fillStyle = across(context, width, ["#2563ff", "#5b6cff", "#8a5cf6", "#28a7f0", "#2563ff"])
    context.globalAlpha = 0.34
    context.beginPath()
    knots.forEach((column, index) => column.forEach((knot, row) => {
      if (row) context.moveTo(column[row - 1].x, column[row - 1].y), context.lineTo(knot.x, knot.y)
      if (index) context.moveTo(knots[index - 1][row].x, knots[index - 1][row].y), context.lineTo(knot.x, knot.y)
    }))
    context.stroke()
    context.globalAlpha = 1
    context.beginPath()
    knots.forEach((column, index) => column.forEach((knot, row) => {
      const size = 0.9 + 2.6 * Math.max(0, Math.sin(index * 0.5 - row * 0.6 + time * 0.8)) ** 6 + (row === rows ? 0.9 : 0)
      context.moveTo(knot.x + size, knot.y)
      context.arc(knot.x, knot.y, size, 0, Math.PI * 2)
    }))
    context.fill()
  },

  // Columns of code that grow like the stems of Apps.
  tools(context, { width, height, reach }, time) {
    const gap = { x: 13, y: 16 }
    context.font = "600 13px ui-monospace, SFMono-Regular, Menlo, monospace"
    context.textAlign = "center"
    const color = across(context, width, ["#6d4df2", "#a45cf5", "#ff4f8b", "#a45cf5", "#5b3df0"])
    for (let column = 0; column * gap.x < width + gap.x; column++) {
      const x = column * gap.x
      const own = chance(column, 1)
      const tall = (reach(x) / gap.y) * (0.4 + 0.7 * chance(column, 2)) * (0.86 + 0.14 * Math.sin(time * 0.5 + column * 0.5)) * growth(time, x / width, own)
      for (let row = 0; row < tall; row++) {
        const seed = chance(row * 57 + column, 3)
        const tip = row + 1 >= tall
        context.fillStyle = color
        context.globalAlpha = tip ? Math.min(1, tall - row) : 0.34 + 0.5 * (row / tall)
        context.fillText(characters[Math.floor(seed * 97 + time * 0.3 + seed * 9) % characters.length], x, height - row * gap.y - 5)
      }
    }
  },

  // The path of things that jump, and the things that follow it.
  motion(context, { width, height, reach }, time) {
    const lines = 15
    const arch = Math.max(118, width / 9)
    const at = (line: number, x: number) => {
      const lift = 0.16 + (line / (lines - 1)) * 0.84
      return height - reach(x) * lift * Math.abs(Math.sin((x / arch) * Math.PI + line * 0.045 - time * 0.12)) * growth(time, x / width)
    }
    const color = across(context, width, ["#ff8a1f", "#ff5a36", "#f0307a", "#ff5a36", "#ff9d2e"])
    context.strokeStyle = context.fillStyle = color
    context.beginPath()
    for (let line = 0; line < lines; line++) {
      for (let x = -4; x <= width + 4; x += 4) {
        if (x < 0) context.moveTo(x, at(line, x))
        else context.lineTo(x, at(line, x))
      }
    }
    context.globalAlpha = 0.55
    context.stroke()
    context.globalAlpha = 1
    context.beginPath()
    for (let ball = 0; ball < Math.round(width / 21); ball++) {
      const line = Math.floor(chance(ball, 1) * lines)
      const x = (chance(ball, 2) * width + time * (16 + 20 * chance(ball, 3))) % width
      const size = (2.2 + 5 * chance(ball, 4) ** 2) * growth(time, x / width)
      context.moveTo(x + size, at(line, x))
      context.arc(x, at(line, x), size, 0, Math.PI * 2)
    }
    context.fill()
  },

  // A current of loose ideas: it comes down on one side, passes under the title and rises on the other.
  labs(context, { width, height, reach }, time) {
    const tones = ["#0b7a75", "#12b3a6", "#2b8fe8", "#7a6cf0", "#ff6fae", "#8fd62b"]
    const amount = Math.round(Math.min(900, width * 0.62))
    context.lineCap = "round"
    const spot = (index: number, moment: number) => {
      const far = width * 1.1
      const x = ((chance(index, 1) * far + moment * (13 + 15 * chance(index, 2))) % far) - width * 0.05
      const turn = moment * (0.5 + 0.5 * chance(index, 5)) + index
      const curl = Math.min(20, reach(x) * 0.12)
      const lift = chance(index, 3) * (0.9 + 0.1 * Math.sin(x * 0.012 - moment * 0.3))
      return { x: x + Math.cos(turn) * curl, y: height - reach(x) * lift * growth(time, x / width) + Math.sin(turn) * curl * 0.8 }
    }
    tones.forEach((tone, group) => {
      for (const thick of [1.5, 2.8]) {
        context.strokeStyle = tone
        context.lineWidth = thick
        context.beginPath()
        for (let index = group; index < amount; index += tones.length) {
          if ((chance(index, 4) > 0.6) !== (thick > 2)) continue
          const head = spot(index, time)
          const tail = spot(index, time - 0.34)
          if (Math.abs(head.x - tail.x) > 60) continue
          context.moveTo(tail.x, tail.y)
          context.lineTo(head.x, head.y)
        }
        context.globalAlpha = thick > 2 ? 1 : 0.72
        context.stroke()
      }
    })
  },

  // Blocks, one on top of the other: building as a way to transform.
  about(context, { width, height, reach }, time) {
    const gap = 13
    context.fillStyle = across(context, width, ["#ff7a4d", "#ff2c62", "#b0185a", "#ff2c62", "#a45cf5"])
    for (let column = 0; column * gap < width; column++) {
      const x = column * gap
      const own = chance(column, 1)
      const tall = (reach(x) / gap) * (0.42 + 0.58 * chance(column, 2)) * (0.9 + 0.1 * Math.sin(time * 0.45 + column * 0.4)) * growth(time, x / width, own)
      for (let row = 0; row < tall; row++) {
        const part = Math.min(1, tall - row)
        // The last block comes from above and settles.
        const side = (gap - 4) * (0.4 + 0.6 * part)
        context.globalAlpha = (0.2 + 0.8 * chance(row * 31 + column, 3) ** 1.5) * part
        context.beginPath()
        context.roundRect(x + (gap - side) / 2, height - (row + 1) * gap - (1 - part) * 16, side, side, 2)
        context.fill()
      }
    }
  },
}

/** The fine drawing behind each title. It leaves the words free and does not react to the cursor. */
export default function Drawing({ name }: { name: DrawingName }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const element = canvas.current!
    const area = element.parentElement!
    const context = element.getContext("2d")
    if (!context) return
    const still = reducedMotion()
    const pause = name === "tools" ? 48 : 15
    let space: Space = { width: 0, height: 0, reach: () => 0 }
    let frame = 0
    let last = 0
    let begin = 0

    const draw = (now: number) => {
      context.clearRect(0, 0, space.width, space.height)
      context.globalAlpha = 1
      context.lineWidth = 1
      drawings[name](context, space, still ? 20 : (now - begin) / 1000)
    }
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      if (now - last < pause) return
      last = now
      begin ||= now
      draw(now)
    }
    const measure = () => {
      const width = element.clientWidth
      const height = element.clientHeight
      const density = Math.min(2, window.devicePixelRatio)
      element.width = width * density
      element.height = height * density
      context.setTransform(density, 0, 0, density, 0, 0)
      const bounds = element.getBoundingClientRect()
      const words = Array.from(area.querySelectorAll("h1, .lead, .badge"), (part) => part.getBoundingClientRect())
      const left = Math.min(...words.map((word) => word.left)) - bounds.left - 30
      const right = Math.max(...words.map((word) => word.right)) - bounds.left + 30
      const room = height - (Math.max(...words.map((word) => word.bottom)) - bounds.top) - 22
      space = {
        width,
        height,
        reach: (x) => {
          const away = Math.min(1, Math.max(0, left - x, x - right) / Math.max(200, width * 0.2))
          return room + (height * 0.86 - room) * away ** 1.25
        },
      }
      if (still || begin) draw(performance.now())
    }
    const resize = new ResizeObserver(measure)
    resize.observe(element)
    // The words change size with the font and the language.
    for (const part of area.querySelectorAll("h1, .lead, .badge")) resize.observe(part)
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop)
    })
    observer.observe(element)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
    }
  }, [name])

  return <canvas className="drawing" ref={canvas} aria-hidden="true" />
}
