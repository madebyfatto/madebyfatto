import { useEffect, useRef } from "react"
import { reducedMotion } from "../demos/shared"

const characters = Array.from("fatto{}[]<>/=+*01;:.")
const CELL = { width: 13, height: 19 }

/** A field of code characters. Light moves through it and gathers around the cursor. */
export default function CodeTexture() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const element = canvas.current!
    const area = element.parentElement!
    const context = element.getContext("2d")
    if (!context) return
    const still = reducedMotion()
    let size = { width: 0, height: 0 }
    let pointer: { x: number; y: number } | null = null
    let visible = false
    let timer = 0

    const draw = () => {
      const time = still ? 4 : performance.now() / 1000
      context.clearRect(0, 0, size.width, size.height)
      context.font = "500 12px ui-monospace, SFMono-Regular, Menlo, monospace"
      for (let row = 0; row * CELL.height < size.height; row++) {
        for (let column = 0; column * CELL.width < size.width; column++) {
          const x = column * CELL.width
          const y = row * CELL.height
          const wave = Math.sin(x * 0.006 + time * 0.5) + Math.sin(y * 0.013 - time * 0.4 + x * 0.004) + Math.sin((x - y) * 0.005 + time * 0.3)
          let light = Math.max(0, wave - 0.5) / 2.5
          if (pointer) light += Math.exp(-(((x - pointer.x) ** 2 + (y - pointer.y) ** 2) / 14000)) * 0.8
          // The character of each cell changes from time to time, never all at once.
          const seed = Math.abs(Math.sin(row * 12.9898 + column * 78.233) * 43758.5453) % 1
          const index = Math.floor(seed * 97 + time * 0.35 + seed * 9) % characters.length
          context.fillStyle = light > 0.62 ? "#ff9cc4" : "#9b82ff"
          context.globalAlpha = Math.min(0.95, 0.2 + light * 0.95)
          context.fillText(characters[index], x, y + 14)
        }
      }
      context.globalAlpha = 1
    }
    const measure = () => {
      const ratio = Math.min(2, window.devicePixelRatio)
      size = { width: element.clientWidth, height: element.clientHeight }
      element.width = size.width * ratio
      element.height = size.height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      draw()
    }
    const move = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect()
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
    }
    const leave = () => {
      pointer = null
    }

    const resize = new ResizeObserver(measure)
    resize.observe(element)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      window.clearInterval(timer)
      if (visible && !still) timer = window.setInterval(draw, 70)
    })
    observer.observe(element)
    area.addEventListener("pointermove", move)
    area.addEventListener("pointerleave", leave)
    return () => {
      window.clearInterval(timer)
      resize.disconnect()
      observer.disconnect()
      area.removeEventListener("pointermove", move)
      area.removeEventListener("pointerleave", leave)
    }
  }, [])

  return <canvas className="code-texture" ref={canvas} aria-hidden="true" />
}
