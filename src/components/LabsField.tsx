import { useEffect, useRef } from "react"
import { reducedMotion } from "../demos/shared"

const TRAIL = 6
const shades = ["#fff7c2", "#d8ff7a", "#6dffc0", "#3fe0ff", "#6f9dff", "#ff8fc7"]

type Wave = { x: number; y: number; start: number }

/**
 * One swarm of light for the three studies. It follows the cursor, builds the
 * letters of a question or spreads a touch, and flies from one shape to the next.
 * It fills the whole surface: the swarm gathers in the free space, and the rest of
 * the light keeps moving around it, always away from the words.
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
    const area = element.closest<HTMLElement>(".surface")!
    const context = element.getContext("2d")
    if (!context) return
    const still = reducedMotion()
    let width = 0
    let height = 0
    let count = 0
    // The first points form the figure; the others fill the background.
    let core = 0
    let focus = { x: 0, y: 0, width: 0, height: 0 }
    let wide = 1
    const guard = document.createElement("canvas")
    let step = 0
    let tick = 0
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
        let size = Math.min(focus.height * 0.62, 260)
        let lines: string[] = []
        const limit = focus.width * 0.92
        // The largest size at which the question fits in the area.
        for (; size > 20; size -= 2) {
          pen.font = font(size)
          lines = []
          for (const word of words) {
            const longer = lines.length ? `${lines[lines.length - 1]} ${word}` : word
            if (lines.length && pen.measureText(longer).width <= limit) lines[lines.length - 1] = longer
            else lines.push(word)
          }
          if (lines.length * size * 1.06 <= focus.height * 0.82 && lines.every((line) => pen.measureText(line).width <= limit)) break
        }
        pen.textAlign = "center"
        pen.textBaseline = "middle"
        lines.forEach((line, index) => pen.fillText(line, focus.x, focus.y + (index - (lines.length - 1) / 2) * size * 1.06))
        const ink = pen.getImageData(0, 0, width, height).data
        const spots: number[] = []
        for (let y = 0; y < height; y += 2) for (let x = 0; x < width; x += 2) if (ink[(y * width + x) * 4 + 3] > 130) spots.push(x, y)
        const amount = spots.length / 2
        for (let index = 0; index < core && amount; index++) {
          const spot = Math.floor(((index + own[index * 3]) / core) * amount) * 2
          home[index * 2] = spots[spot] + own[index * 3 + 1]
          home[index * 2 + 1] = spots[spot + 1] + own[index * 3 + 2]
        }
      } else {
        for (let index = 0; index < count; index++) {
          const radius = index < core ? Math.sqrt((index + 0.5) / core) : Math.sqrt(1 + ((index - core) / (count - core)) * (wide * wide - 1))
          const angle = index * 2.399963
          home[index * 2] = focus.x + Math.cos(angle) * radius * focus.width * 0.46
          home[index * 2 + 1] = focus.y + Math.sin(angle) * radius * focus.height * 0.46
        }
      }
      if (still) for (let index = 0; index < 160; index++) move(4000 + index * 16)
      if (still) paint()
    }

    const move = (now: number) => {
      const { study: chosen } = current.current
      const size = Math.min(focus.width, focus.height)
      const stretch = Math.max(1, Math.min(1.7, (focus.width / focus.height) * 0.86))
      const idle = still
        ? { x: focus.x, y: focus.y }
        : { x: focus.x + focus.width * (chosen === 1 ? 0.46 : 0.07) * Math.sin(now / 3800), y: focus.y + focus.height * 0.05 * Math.sin(now / 2900) }
      const goal = pointer ?? idle
      target = { x: target.x + (goal.x - target.x) * 0.12, y: target.y + (goal.y - target.y) * 0.12 }
      if (chosen === 2 && !pointer && !still && (!waves.length || now - waves[waves.length - 1].start > 4600)) waves.push({ x: idle.x, y: idle.y, start: now })
      waves = waves.filter((wave) => now - wave.start < 3800)
      // Slow light keeps fewer positions of its path, so it still leaves a trail.
      tick = (tick + 1) % [3, 2, 1][chosen]
      if (!tick) step = (step + 1) % TRAIL

      for (let index = 0; index < count; index++) {
        const at = index * 4
        let x = place[at]
        let y = place[at + 1]
        let vx = place[at + 2]
        let vy = place[at + 3]
        const seed = own[index * 3]
        const back = index >= core
        const dx = x - (back ? focus.x : target.x)
        const dy = y - (back ? focus.y : target.y)
        const distance = Math.hypot(dx, dy) || 1
        if (chosen === 0 || (back && chosen === 1)) {
          const ox = dx / stretch
          const far = Math.hypot(ox, dy) || 1
          // Everyone turns around the same point, each at its own distance.
          const angle = Math.atan2(dy, ox)
          const ring = back ? 0.5 + own[index * 3 + 1] * wide * 0.5 : 0.07 + Math.pow(own[index * 3 + 1], 0.8) * 0.28
          const orbit = size * ring * (1 + (back ? 0.12 : 0.3) * Math.sin(angle * 3 + now / 3400 + (back ? 3 + ring : ring * 9)))
          const pull = Math.max(-1, Math.min(1, (orbit - far) / (size * 0.12)))
          // Slow while it turns, faster only to reach the cursor.
          const chase = back ? 0.8 : 1 + 1.8 * Math.max(0, Math.min(1, (far - orbit) / size - 0.12))
          const pace = size * (0.0034 + seed * 0.003) * chase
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
              const age = (now - wave.start) / 3800
              const wx = x - wave.x
              const wy = y - wave.y
              const far = Math.hypot(wx, wy) || 1
              const hit = Math.exp(-(((far - age * Math.max(size * 1.7, width * 0.95)) / (size * 0.07)) ** 2)) * (1 - age) * size * 0.0075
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
      const group = Math.ceil(core / shades.length)
      for (let shade = 0; shade < shades.length; shade++) {
        context.strokeStyle = shades[shade]
        // A faint path behind each point, and a bright head.
        for (const [length, line, alpha, from, to] of [[TRAIL - 1, 1.1, 0.34, 0, core], [2, chosen === 1 ? 3.4 : chosen === 2 ? 2.6 : 2, 0.9, 0, core], [TRAIL - 1, chosen === 2 ? 2.6 : 1.5, chosen === 2 ? 0.55 : 0.4, core, count]]) {
          context.beginPath()
          for (let index = from; index < to; index++) {
            const color = index >= core
              ? 2 + (index % 4)
              : chosen === 0
              ? Math.min(shades.length - 1, Math.floor(own[index * 3 + 1] * shades.length))
              : chosen === 1
                ? Math.max(0, Math.min(shades.length - 1, Math.floor(((home[index * 2] - focus.x) / focus.width + 0.46) * 1.09 * shades.length)))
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
      // The light goes out softly behind the words.
      context.globalCompositeOperation = "destination-out"
      context.drawImage(guard, 0, 0, width, height)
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
      const bounds = element.getBoundingClientRect()
      const inside = (part: Element) => {
        const rect = part.getBoundingClientRect()
        return { left: rect.left - bounds.left, top: rect.top - bounds.top, right: rect.right - bounds.left, bottom: rect.bottom - bounds.top }
      }
      const words = Array.from(area.querySelectorAll(".hero-copy > *, .labs-caption > *, .division-copy > *, .front-copy > *"), inside)
      const stage = area.querySelector(".labs-area")
      const low = Math.max(0, ...words.map((word) => word.bottom))
      const free = stage ? inside(stage) : { left: 0, right: width, top: low, bottom: height }
      focus = { x: (free.left + free.right) / 2, y: (free.top + free.bottom) / 2, width: free.right - free.left, height: free.bottom - free.top }
      wide = Math.hypot(Math.max(focus.x, width - focus.x) / (focus.width * 0.46), Math.max(focus.y, height - focus.y) / (focus.height * 0.46))
      guard.width = Math.ceil(width / 2)
      guard.height = Math.ceil(height / 2)
      const shade = guard.getContext("2d")!
      shade.scale(0.5, 0.5)
      // Only the blurred shadow lands on the canvas: the shape itself stays outside.
      shade.shadowColor = "rgb(0 0 0 / 92%)"
      shade.shadowBlur = 12
      shade.shadowOffsetX = width
      for (const word of words) shade.fillRect(word.left - 12 - width * 2, word.top - 8, word.right - word.left + 24, word.bottom - word.top + 16)
      const figure = Math.round(Math.max(420, Math.min(1900, (focus.width * focus.height) / 130)))
      const amount = figure + Math.round(Math.min(1500, (width * height) / (stage ? 560 : 1100)))
      if (amount !== count) {
        count = amount
        core = figure
        place = new Float32Array(count * 4)
        home = new Float32Array(count * 2)
        own = Float32Array.from({ length: count * 3 }, Math.random)
        path = new Float32Array(count * TRAIL * 2)
        for (let index = 0; index < count; index++) {
          // It opens already turning, close to where each point belongs.
          const angle = Math.random() * Math.PI * 2
          const ring = index >= core ? 0.5 + own[index * 3 + 1] * wide * 0.5 : 0.07 + Math.pow(own[index * 3 + 1], 0.8) * 0.28
          const far = Math.min(focus.width, focus.height) * ring * (index >= core ? 1 : 1 + 0.3 * Math.sin(angle * 3 + performance.now() / 3400 + ring * 9))
          place[index * 4] = focus.x + Math.cos(angle) * far * Math.max(1, Math.min(1.7, (focus.width / focus.height) * 0.86))
          place[index * 4 + 1] = focus.y + Math.sin(angle) * far
          for (let back = 0; back < TRAIL; back++) path.set([place[index * 4], place[index * 4 + 1]], (index * TRAIL + back) * 2)
        }
        target = { x: focus.x, y: focus.y }
      }
      settle()
    }
    arrange.current = settle

    const locate = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect()
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
    }
    const press = (event: PointerEvent) => {
      if ((event.target as Element).closest(".toolbar")) return
      locate(event)
      if (current.current.study === 2 && !still) waves.push({ ...pointer!, start: performance.now() })
    }
    const leave = () => {
      pointer = null
    }

    const resize = new ResizeObserver(measure)
    resize.observe(element)
    // The words change size with the font, the study and the language.
    for (const part of area.querySelectorAll(".hero-copy, .labs-caption, .division-copy, .front-copy")) resize.observe(part)
    document.fonts.ready.then(settle)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (visible && !still) frame = requestAnimationFrame(loop)
    })
    observer.observe(element)
    if (!still) area.addEventListener("pointermove", locate)
    area.addEventListener("pointerdown", press)
    area.addEventListener("pointerleave", leave)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      area.removeEventListener("pointermove", locate)
      area.removeEventListener("pointerdown", press)
      area.removeEventListener("pointerleave", leave)
    }
  }, [])

  return <canvas className="labs-field" ref={canvas} aria-hidden="true" />
}
