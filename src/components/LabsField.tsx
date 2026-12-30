import { useEffect, useRef } from "react"
import { reducedMotion } from "../demos/shared"

const TRAIL = 6
const shades = ["#fff7c2", "#d8ff7a", "#6dffc0", "#3fe0ff", "#6f9dff", "#ff8fc7"]

type Wave = { x: number; y: number; start: number }

/**
 * One swarm of light for the three studies. It follows the cursor, builds the
 * letters of a question or spreads a touch, and flies from one shape to the next.
 */
export default function LabsField({ study = 0, text = "" }: { study?: number; text?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const current = useRef({ study, text })
  const arrange = useRef(() => {})

  useEffect(() => {
    current.current = { study, text }
    arrange.current()
  }, [study, text])

  useEffect(() => {
    const element = canvas.current!
    const context = element.getContext("2d")
    if (!context) return
    const still = reducedMotion()
    let width = 0
    let height = 0
    let count = 0
    let step = 0
    let frame = 0
    let last = 0
    let visible = false
    let pointer: { x: number; y: number } | null = null
    let target = { x: 0, y: 0 }
    let waves: Wave[] = []
    // For each point: position and speed, where it belongs, its own number and its recent path.
    let place = new Float32Array(0)
    let home = new Float32Array(0)
    let own = new Float32Array(0)
    let path = new Float32Array(0)

    const settle = () => {
      if (!count) return
      waves = []
      if (current.current.study === 1) {
        const page = document.createElement("canvas")
        page.width = width
        page.height = height
        const pen = page.getContext("2d", { willReadFrequently: true })!
        const words = current.current.text.split(" ")
        const font = (size: number) => `700 ${size}px ${getComputedStyle(element).fontFamily}`
        let size = Math.min(height * 0.62, 260)
        let lines: string[] = []
        const limit = width * 0.8
        // The largest size at which the question fits in the area.
        for (; size > 20; size -= 2) {
          pen.font = font(size)
          lines = []
          for (const word of words) {
            const longer = lines.length ? `${lines[lines.length - 1]} ${word}` : word
            if (lines.length && pen.measureText(longer).width <= limit) lines[lines.length - 1] = longer
            else lines.push(word)
          }
          if (lines.length * size * 1.06 <= height * 0.82 && lines.every((line) => pen.measureText(line).width <= limit)) break
        }
        pen.textAlign = "center"
        pen.textBaseline = "middle"
        lines.forEach((line, index) => pen.fillText(line, width / 2, height / 2 + (index - (lines.length - 1) / 2) * size * 1.06))
        const ink = pen.getImageData(0, 0, width, height).data
        const spots: number[] = []
        for (let y = 0; y < height; y += 2) for (let x = 0; x < width; x += 2) if (ink[(y * width + x) * 4 + 3] > 130) spots.push(x, y)
        const amount = spots.length / 2
        for (let index = 0; index < count && amount; index++) {
          const spot = Math.floor(((index + own[index * 3]) / count) * amount) * 2
          home[index * 2] = spots[spot] + own[index * 3 + 1]
          home[index * 2 + 1] = spots[spot + 1] + own[index * 3 + 2]
        }
      } else {
        for (let index = 0; index < count; index++) {
          const radius = Math.sqrt((index + 0.5) / count)
          const angle = index * 2.399963
          home[index * 2] = width / 2 + Math.cos(angle) * radius * width * 0.42
          home[index * 2 + 1] = height / 2 + Math.sin(angle) * radius * height * 0.42
        }
      }
      if (still) for (let index = 0; index < 160; index++) move(4000 + index * 16)
      if (still) paint()
    }

    const move = (now: number) => {
      const { study: chosen } = current.current
      const size = Math.min(width, height)
      const stretch = Math.max(1, Math.min(1.7, (width / height) * 0.86))
      const idle = still
        ? { x: width / 2, y: height / 2 }
        : { x: width * (0.5 + (chosen === 1 ? 0.42 : 0.07) * Math.sin(now / 1900)), y: height * (0.5 + 0.05 * Math.sin(now / 1300)) }
      const goal = pointer ?? idle
      target = { x: target.x + (goal.x - target.x) * 0.12, y: target.y + (goal.y - target.y) * 0.12 }
      if (chosen === 2 && !pointer && !still && (!waves.length || now - waves[waves.length - 1].start > 2400)) waves.push({ x: idle.x, y: idle.y, start: now })
      waves = waves.filter((wave) => now - wave.start < 2200)
      step = (step + 1) % TRAIL

      for (let index = 0; index < count; index++) {
        const at = index * 4
        let x = place[at]
        let y = place[at + 1]
        let vx = place[at + 2]
        let vy = place[at + 3]
        const seed = own[index * 3]
        const dx = x - target.x
        const dy = y - target.y
        const distance = Math.hypot(dx, dy) || 1
        if (chosen === 0) {
          const ox = dx / stretch
          const far = Math.hypot(ox, dy) || 1
          // Everyone turns around the same point, each at its own distance.
          const angle = Math.atan2(dy, ox)
          const wide = 0.07 + Math.pow(own[index * 3 + 1], 0.8) * 0.28
          const orbit = size * wide * (1 + 0.3 * Math.sin(angle * 3 + now / 1400 + wide * 9))
          const pull = Math.max(-1, Math.min(1, (orbit - far) / (size * 0.12)))
          const pace = size * (0.0085 + seed * 0.0075)
          vx += ((-dy / far + (ox / far) * pull * 1.3) * pace * stretch - vx) * 0.075
          vy += ((ox / far + (dy / far) * pull * 1.3) * pace - vy) * 0.075
        } else {
          const spring = chosen === 1 ? 0.035 + seed * 0.03 : 0.022
          vx += (home[index * 2] - x) * spring
          vy += (home[index * 2 + 1] - y) * spring
          if (chosen === 1) {
            const reach = size * 0.2
            const push = Math.exp(-((distance / reach) ** 2)) * (still ? 0 : pointer ? 1 : 0.42)
            vx += ((dx / distance) * 2.6 - (dy / distance) * 3.4) * push
            vy += ((dy / distance) * 2.6 + (dx / distance) * 3.4) * push
          } else {
            for (const wave of waves) {
              const age = (now - wave.start) / 2200
              const wx = x - wave.x
              const wy = y - wave.y
              const far = Math.hypot(wx, wy) || 1
              const hit = Math.exp(-(((far - age * width * 0.95) / (size * 0.07)) ** 2)) * (1 - age) * size * 0.012
              vx += (wx / far) * hit
              vy += (wy / far) * hit
            }
          }
          vx *= 0.84
          vy *= 0.84
        }
        x += vx
        y += vy
        place[at] = x
        place[at + 1] = y
        place[at + 2] = vx
        place[at + 3] = vy
        path[(index * TRAIL + step) * 2] = x
        path[(index * TRAIL + step) * 2 + 1] = y
      }
    }

    const paint = () => {
      const { study: chosen } = current.current
      context.clearRect(0, 0, width, height)
      context.globalCompositeOperation = "lighter"
      context.lineCap = "round"
      const group = Math.ceil(count / shades.length)
      for (let shade = 0; shade < shades.length; shade++) {
        context.strokeStyle = shades[shade]
        // A faint path behind each point, and a bright head.
        for (const [length, line, alpha] of [[TRAIL - 1, 1.1, 0.34], [2, chosen === 1 ? 3.4 : 2, 0.9]]) {
          context.beginPath()
          for (let index = 0; index < count; index++) {
            const color = chosen === 0
              ? Math.min(shades.length - 1, Math.floor(own[index * 3 + 1] * shades.length))
              : chosen === 1
                ? Math.max(0, Math.min(shades.length - 1, Math.floor((home[index * 2] / width - 0.08) * 1.19 * shades.length)))
                : Math.floor(index / group)
            if (color !== shade) continue
            for (let back = 0; back <= length; back++) {
              const spot = (index * TRAIL + ((step - back + TRAIL) % TRAIL)) * 2
              if (back) context.lineTo(path[spot], path[spot + 1])
              else context.moveTo(path[spot], path[spot + 1] + 0.01)
            }
          }
          context.lineWidth = line
          context.globalAlpha = alpha
          context.stroke()
        }
      }
      context.globalAlpha = 1
    }

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      if (now - last < 15) return
      last = now
      move(now)
      paint()
    }

    const measure = () => {
      if (!element.clientWidth || !element.clientHeight) return
      width = Math.round(element.clientWidth)
      height = Math.round(element.clientHeight)
      const density = Math.min(2, window.devicePixelRatio)
      element.width = width * density
      element.height = height * density
      context.setTransform(density, 0, 0, density, 0, 0)
      const amount = Math.round(Math.max(520, Math.min(2000, (width * height) / 150)))
      if (amount !== count) {
        count = amount
        place = new Float32Array(count * 4)
        home = new Float32Array(count * 2)
        own = Float32Array.from({ length: count * 3 }, Math.random)
        path = new Float32Array(count * TRAIL * 2)
        for (let index = 0; index < count; index++) {
          place[index * 4] = Math.random() * width
          place[index * 4 + 1] = Math.random() * height
          for (let back = 0; back < TRAIL; back++) path.set([place[index * 4], place[index * 4 + 1]], (index * TRAIL + back) * 2)
        }
        target = { x: width / 2, y: height / 2 }
      }
      settle()
    }
    arrange.current = settle

    const locate = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect()
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
    }
    const press = (event: PointerEvent) => {
      locate(event)
      if (current.current.study === 2 && !still) waves.push({ ...pointer!, start: performance.now() })
    }
    const leave = () => {
      pointer = null
    }

    const resize = new ResizeObserver(measure)
    resize.observe(element)
    document.fonts.ready.then(settle)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (visible && !still) frame = requestAnimationFrame(loop)
    })
    observer.observe(element)
    if (!still) element.addEventListener("pointermove", locate)
    element.addEventListener("pointerdown", press)
    element.addEventListener("pointerleave", leave)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      element.removeEventListener("pointermove", locate)
      element.removeEventListener("pointerdown", press)
      element.removeEventListener("pointerleave", leave)
    }
  }, [])

  return <canvas className="labs-field" ref={canvas} aria-hidden="true" />
}
