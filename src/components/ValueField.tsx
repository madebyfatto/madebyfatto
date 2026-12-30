import { useEffect, useRef } from "react"
import { reducedMotion } from "../demos/shared"

const COUNT = 2100
const TURN = Math.PI * 2

type Place = (index: number, time: number) => [x: number, y: number, size: number]

/** The same blocks build a different figure for each value. Positions go from -1 to 1. */
const figures: Place[] = [
  // Everything turns around one point.
  (index, time) => {
    const ring = Math.floor(Math.sqrt(index / COUNT) * 9)
    const first = Math.ceil((ring / 9) ** 2 * COUNT)
    const amount = Math.ceil(((ring + 1) / 9) ** 2 * COUNT) - first
    const angle = ((index - first) / amount) * TURN + time * 0.16 * (ring % 2 ? 1 : -1)
    const radius = (ring + 0.35) / 8.6
    return [Math.cos(angle) * radius, Math.sin(angle) * radius, ring === 0 ? 2.1 : 1]
  },
  // A drawing made of fine, exact lines.
  (index, time) => {
    const layer = index % 10
    const angle = (index / COUNT) * TURN + time * 0.05
    const radius = (0.16 + layer * 0.082) * (1 + 0.17 * Math.cos(8 * angle + layer * 0.42 - time * 0.5))
    return [Math.cos(angle) * radius, Math.sin(angle) * radius, 0.75 + layer * 0.05]
  },
  // Several paths tried at once.
  (index, time) => {
    const path = index % 5
    const step = (index / COUNT) * TURN + time * (0.18 + path * 0.03)
    const tilt = (path / 5) * Math.PI + time * 0.03
    const px = Math.cos(step) * 0.98
    const py = Math.sin(step) * 0.34 + Math.sin(step * 3 + path + time * 0.6) * 0.045
    return [px * Math.cos(tilt) - py * Math.sin(tilt), px * Math.sin(tilt) + py * Math.cos(tilt), 0.7 + 0.8 * Math.max(0, Math.cos(step * 2 - time))]
  },
  // Waves that start small and reach far.
  (index, time) => {
    const radius = Math.sqrt((index + 0.5) / COUNT)
    const angle = index * 2.399963 + time * 0.03
    const wave = Math.max(0, Math.sin(radius * 11 - time * 1.7))
    return [Math.cos(angle) * radius, Math.sin(angle) * radius, 0.45 + radius * 0.5 + wave * 1.25]
  },
]

const mix = (from: number[], to: number[], amount: number) => from.map((value, index) => Math.round(value + (to[index] - value) * amount))
const shades = Array.from({ length: 24 }, (_, index) => {
  const place = index / 23
  const color = place < 0.5 ? mix([255, 138, 92], [255, 44, 98], place * 2) : mix([255, 44, 98], [178, 92, 255], place * 2 - 1)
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
    let pointer: { x: number; y: number } | null = null
    let frame = 0
    let current = chosen.current

    const draw = (now: number) => {
      const time = still ? 6 : now / 1000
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
          const pull = 0.012 + (index % 11) * 0.0022
          block.vx = (block.vx - block.x * pull) * 0.86
          block.vy = (block.vy - block.y * pull) * 0.86
          if (pointer) {
            const dx = x + block.x - pointer.x
            const dy = y + block.y - pointer.y
            const push = Math.exp(-(dx * dx + dy * dy) * 26) * 0.012
            const distance = Math.hypot(dx, dy) || 1
            block.vx += (dx / distance) * push
            block.vy += (dy / distance) * push
          }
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
    const move = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect()
      pointer = { x: (event.clientX - bounds.left - center.x) / center.radius, y: (event.clientY - bounds.top - center.y) / center.radius }
    }
    const leave = () => {
      pointer = null
    }

    if (still) redraw.current = () => draw(0)
    const resize = new ResizeObserver(measure)
    resize.observe(element)
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop)
    })
    observer.observe(element)
    area.addEventListener("pointermove", move)
    area.addEventListener("pointerleave", leave)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      area.removeEventListener("pointermove", move)
      area.removeEventListener("pointerleave", leave)
    }
  }, [])

  return <canvas className="value-field" ref={canvas} aria-hidden="true" />
}
