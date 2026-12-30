import { useEffect, useRef } from "react"
import { reducedMotion } from "../demos/shared"

// From left to right, the colors of the three products: Alvi, Zazlo and Alvinho.
const tones = ["#ff2d55", "#ff6f8d", "#ffa04d", "#a9d62b", "#1f9d6b", "#8a5cf6", "#c05cf0", "#ff5fa2"]

type Stem = { x: number; tall: number; dot: number; tone: number; own: number }

/** Products that grow: thin stems, each one ending in the brand's full stop. They leave the title free. */
export default function Meadow() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const element = canvas.current!
    const area = element.parentElement!
    const context = element.getContext("2d")
    if (!context) return
    const still = reducedMotion()
    let width = 0
    let height = 0
    let stems: Stem[] = []
    let frame = 0
    let last = 0
    let begin = 0

    const draw = (now: number) => {
      const time = still ? 20 : (now - begin) / 1000
      context.clearRect(0, 0, width, height)
      const tips = stems.map((stem) => {
        const age = Math.max(0, Math.min(1, (time - (stem.x / width) * 0.5 - stem.own * 0.5) / 1.3))
        const tall = stem.tall * (1 - (1 - age) ** 4)
        const sway = tall * (0.075 * Math.sin(time * 0.7 + stem.x * 0.006) + 0.03 * Math.sin(time * 1.3 + stem.own * 20))
        return { x: stem.x + sway, y: height - tall, size: stem.dot * age }
      })
      tones.forEach((tone, index) => {
        context.strokeStyle = context.fillStyle = tone
        context.globalAlpha = 0.42
        context.beginPath()
        stems.forEach((stem, item) => {
          if (stem.tone !== index) return
          const tip = tips[item]
          context.moveTo(stem.x, height)
          context.quadraticCurveTo(stem.x, height - (height - tip.y) * 0.55, tip.x, tip.y)
        })
        context.stroke()
        context.globalAlpha = 1
        context.beginPath()
        stems.forEach((stem, item) => {
          if (stem.tone !== index) return
          const tip = tips[item]
          context.moveTo(tip.x + tip.size, tip.y)
          context.arc(tip.x, tip.y, tip.size, 0, Math.PI * 2)
        })
        context.fill()
      })
    }
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      if (now - last < 15) return
      last = now
      begin ||= now
      draw(now)
    }
    const plant = () => {
      width = element.clientWidth
      height = element.clientHeight
      const density = Math.min(2, window.devicePixelRatio)
      element.width = width * density
      element.height = height * density
      context.setTransform(density, 0, 0, density, 0, 0)
      const bounds = element.getBoundingClientRect()
      const parts = Array.from(area.querySelectorAll("h1, .lead"), (part) => part.getBoundingClientRect())
      const left = Math.min(...parts.map((part) => part.left)) - bounds.left - 28
      const right = Math.max(...parts.map((part) => part.right)) - bounds.left + 28
      const room = height - (Math.max(...parts.map((part) => part.bottom)) - bounds.top) - 18
      const amount = Math.round(width / (width < 700 ? 7 : 8.5))
      const chance = (index: number, seed: number) => Math.abs(Math.sin(index * 127.1 + seed * 311.7) * 43758.5453) % 1
      stems = Array.from({ length: amount }, (_, index) => {
        const own = chance(index, 1)
        const x = ((index + 0.5 + (own - 0.5) * 0.8) / amount) * width
        const away = Math.max(0, left - x, x - right) / Math.max(200, width * 0.2)
        const open = Math.min(1, away) ** 1.25
        const limit = room + (height * 0.86 - room) * open
        return { x, tall: limit * (0.3 + 0.7 * chance(index, 2)), dot: 1.8 + 3.6 * chance(index, 3) ** 2 + open * 1.8 * chance(index, 4), tone: Math.max(0, Math.min(tones.length - 1, Math.floor((x / width + (chance(index, 5) - 0.5) * 0.3) * tones.length))), own }
      })
      if (still || begin) draw(performance.now())
    }
    const resize = new ResizeObserver(plant)
    resize.observe(element)
    // The words change size with the font and the language.
    for (const part of area.querySelectorAll("h1, .lead")) resize.observe(part)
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

  return <canvas className="meadow" ref={canvas} aria-hidden="true" />
}
