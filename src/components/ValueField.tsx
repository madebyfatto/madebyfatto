import { useEffect, useRef } from "react"
import { reducedMotion } from "../demos/shared"

const COUNT = 2100
const TURN = Math.PI * 2

type Place = (index: number, time: number) => [x: number, y: number, size: number]

/** The same blocks build a different figure for each value. Positions go from -1 to 1. */
const figures: Place[] = [
  // Everything goes to one point.
  (index, time) => {
    const part = 1 - ((index / COUNT + time * 0.012) % 1)
    const radius = Math.sqrt(part)
    const angle = index * 2.399963 + time * 0.05
    return [Math.cos(angle) * radius, Math.sin(angle) * radius, (0.35 + 1.25 * radius ** 1.6) * Math.min(1, part * 30, (1 - part) * 14)]
  },
  // A drawing made of fine, exact lines.
  (index, time) => {
    const layer = index % 10
    const angle = (index / COUNT) * TURN + time * 0.05
    const radius = (0.15 + layer * 0.076) * (1 + 0.17 * Math.cos(8 * angle + layer * 0.42 - time * 0.5))
    return [Math.cos(angle) * radius, Math.sin(angle) * radius, 0.75 + layer * 0.05]
  },
  // Several paths tried at once.
  (index, time) => {
    const path = index % 5
    const step = (index / COUNT) * TURN + time * (0.18 + path * 0.03)
    const tilt = (path / 5) * Math.PI + time * 0.03
    const px = Math.cos(step) * 0.98
    const py = Math.sin(step) * 0.34 + Math.sin(step * 3 + path + time * 0.6) * 0.045
    return [px * Math.cos(tilt) - py * Math.sin(tilt), px * Math.sin(tilt) + py * Math.cos(tilt), index % 420 < 5 ? 4 : 0.55 + 0.6 * Math.max(0, Math.cos(step * 2 - time))]
  },
  // From one small center, it reaches far.
  (index, time) => {
    const ray = index % 84
    const step = Math.floor(index / 84) / 24
    const angle = (ray / 84) * TURN + time * 0.04
    const long = 0.72 + 0.2 * Math.sin(ray * 2.4 + time * 0.5) + 0.06 * Math.sin(ray * 5.1 - time * 0.3)
    const radius = 0.14 + (long - 0.14) * step
    const bend = angle + step * step * 0.22 * Math.sin(time * 0.3 + ray * 0.15)
    return [Math.cos(bend) * radius, Math.sin(bend) * radius, step > 0.97 ? 2.9 : 0.42 + step * 0.4]
  },
]

const mix = (from: number[], to: number[], amount: number) => from.map((value, index) => Math.round(value + (to[index] - value) * amount))
const shades = Array.from({ length: 24 }, (_, index) => {
  const place = index / 23
  const color = place < 0.5 ? mix([255, 122, 40], [244, 28, 88], place * 2) : mix([244, 28, 88], [136, 66, 240], place * 2 - 1)
  return `rgb(${color.join()})`
})

/** Draws inside the element that carries `data-figure`, on a canvas as large as the section. */
export default function ValueField({ value }: { value: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const chosen = useRef(value)
  const redraw = useRef(() => {})
  chosen.current = value

  useEffect(() => redraw.current(), [value])

  useEffect(() => {
    const element = canvas.current!
    const area = element.parentElement!
    const frameBox = area.querySelector("[data-figure]")!
    const context = element.getContext("2d")
    if (!context) return
    const still = reducedMotion()
    // How far each block is from its place. They start spread out and come together.
    const blocks = Array.from({ length: COUNT }, (_, index) => {
      const angle = index * 2.4
      return { x: Math.cos(angle) * (1.4 + (index % 7) * 0.25), y: Math.sin(angle) * (1.2 + (index % 5) * 0.2), vx: 0, vy: 0, size: 0 }
    })
    let size = { width: 0, height: 0 }
    let center = { x: 0, y: 0, radius: 1 }
    let frame = 0
    let current = chosen.current

    const draw = (now: number) => {
      const time = still ? 6 : now / 2200
      const place = figures[chosen.current]
      if (current !== chosen.current) {
        // Same position on screen, now measured from the place in the next figure.
        blocks.forEach((block, index) => {
          const from = figures[current](index, time)
          const to = place(index, time)
          block.x += from[0] - to[0]
          block.y += from[1] - to[1]
        })
        current = chosen.current
      }
      const scale = Math.max(1.5, center.radius / 100)
      context.clearRect(0, 0, size.width, size.height)
      for (let index = 0; index < COUNT; index++) {
        const block = blocks[index]
        const [x, y, large] = place(index, time)
        if (still) {
          block.x = block.y = 0
          block.size = large
        } else {
          // Each block has its own pace, so the figure changes as a flow.
          const pull = 0.004 + (index % 11) * 0.0008
          block.vx = (block.vx - block.x * pull) * 0.86
          block.vy = (block.vy - block.y * pull) * 0.86
          block.x += block.vx
          block.y += block.vy
          block.size += (large - block.size) * 0.08
        }
        const side = block.size * scale
        const px = x + block.x
        const py = y + block.y
        const tone = Math.min(23, Math.max(0, Math.floor(((px + py * 0.6) / 2.6 + 0.5) * 24)))
        context.fillStyle = shades[tone]
        context.fillRect(center.x + px * center.radius - side / 2, center.y + py * center.radius - side / 2, side, side)
      }
    }
    const loop = (now: number) => {
      draw(now)
      frame = requestAnimationFrame(loop)
    }
    const measure = () => {
      const ratio = Math.min(2, window.devicePixelRatio)
      const bounds = element.getBoundingClientRect()
      const box = frameBox.getBoundingClientRect()
      size = { width: bounds.width, height: bounds.height }
      center = { x: box.left - bounds.left + box.width / 2, y: box.top - bounds.top + box.height / 2, radius: Math.min(box.width, box.height) / 2 }
      element.width = size.width * ratio
      element.height = size.height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      draw(performance.now())
    }

    if (still) redraw.current = () => draw(0)
    const resize = new ResizeObserver(measure)
    resize.observe(element)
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
  }, [])

  return <canvas className="value-field" ref={canvas} aria-hidden="true" />
}
