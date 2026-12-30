import { useEffect, useRef } from "react"
import { reducedMotion } from "../demos/shared"

const LINES = 46

const ease = (value: number) => {
  const held = Math.max(0, Math.min(1, value))
  return held ** 3 * (held * (held * 6 - 15) + 10)
}

/**
 * The phrase, drawn: many possible paths come in loose from the left, meet under
 * "It is built" and leave as one. They never cross the words.
 */
export default function Paths() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const element = canvas.current!
    const area = element.parentElement!
    const context = element.getContext("2d")
    if (!context) return
    const still = reducedMotion()
    let width = 0
    let height = 0
    // The space of the phrase, which the paths go around: left, right and bottom.
    let words = { left: 0, right: 0, bottom: 0, aside: true }
    let color: CanvasGradient
    let frame = 0
    let last = 0
    let begin = 0
    let pointer: { x: number; y: number } | null = null
    let force = 0
    let near = { x: 0, y: 0 }

    const draw = (now: number) => {
      const time = still ? 6 : (now - begin) / 1000
      const drawn = still ? 1 : ease(time / 2.6)
      force += ((pointer ? 1 : 0) - force) * 0.06
      if (pointer) near = { x: near.x + (pointer.x - near.x) * 0.1, y: near.y + (pointer.y - near.y) * 0.1 }
      context.clearRect(0, 0, width, height)
      context.strokeStyle = color
      const steps = Math.max(40, Math.round(width / 14))
      for (let line = 0; line < LINES; line++) {
        const lane = line / (LINES - 1) - 0.5
        const own = Math.sin(line * 127.1) * 0.5
        const reach = drawn * (1.02 + own * 0.14) + (drawn === 1 ? 0.1 : 0)
        context.beginPath()
        for (let step = 0; step <= steps; step++) {
          const x = step / steps
          if (x > reach) break
          const loose = 1 - ease(x / (words.left + 0.09))
          const rise = ease((x - words.right + 0.13) / (1.17 - words.right))
          const room = height - words.bottom
          const ribbon = words.bottom + room * (0.5 + 0.3 * Math.sin(x * 6.2 - time * 0.4 + lane * 2.1) + lane * 0.12)
          const top = words.aside ? 0 : words.bottom
          const free = top + (height - top) * (0.45 + lane * 0.9 + own * 0.08 + 0.035 * Math.sin(x * 14 + line * 1.7 + time * 0.5))
          let y = ribbon * (1 - loose) + free * loose - (words.aside ? rise * height * (0.62 + lane * 0.34) : 0)
          const dx = x * width - near.x
          const dy = y - near.y
          y += Math.sign(dy || 1) * 26 * force * Math.exp(-(dx * dx) / 16000 - (dy * dy) / 5000)
          if (step) context.lineTo(x * width, y)
          else context.moveTo(0, y)
        }
        context.globalAlpha = 0.3 + 0.5 * (0.5 + own)
        context.lineWidth = line % 9 === 4 ? 2 : 1
        context.stroke()
      }
    }
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      if (now - last < 15) return
      last = now
      begin ||= now
      draw(now)
    }
    const resize = new ResizeObserver(() => {
      width = element.clientWidth
      height = element.clientHeight
      const density = Math.min(2, window.devicePixelRatio)
      element.width = width * density
      element.height = height * density
      context.setTransform(density, 0, 0, density, 0, 0)
      const bounds = element.getBoundingClientRect()
      const title = Array.from(area.querySelectorAll("h1 > span"), (part) => part.getBoundingClientRect())
      const left = (Math.min(...title.map((part) => part.left)) - bounds.left) / width
      // Without room beside the phrase, everything happens below it.
      const aside = left > 0.13 && width > 760
      words = {
        aside,
        left: aside ? left : 0.4,
        right: Math.min(0.94, (Math.max(...title.map((part) => part.right)) - bounds.left) / width),
        bottom: area.querySelector(".lead")!.getBoundingClientRect().bottom - bounds.top + 10,
      }
      color = context.createLinearGradient(0, 0, width, 0)
      for (const [place, tone] of [[0, "#ff9a5c"], [0.25, "#ff3d6e"], [0.55, "#d93a9e"], [0.8, "#8a4df0"], [1, "#4f6bff"]] as const) color.addColorStop(place, tone)
      if (still || begin) draw(performance.now())
    })
    resize.observe(element)
    // The words change size with the font and the language.
    for (const part of area.querySelectorAll("h1, .lead")) resize.observe(part)
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop)
    })
    observer.observe(element)
    const move = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect()
      const next = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
      if (!pointer) near = next
      pointer = next
    }
    const leave = () => {
      pointer = null
    }
    if (!still) area.addEventListener("pointermove", move)
    area.addEventListener("pointerleave", leave)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      area.removeEventListener("pointermove", move)
      area.removeEventListener("pointerleave", leave)
    }
  }, [])

  return <canvas className="paths" ref={canvas} aria-hidden="true" />
}
