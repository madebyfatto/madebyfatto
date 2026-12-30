import { useEffect, useRef, useState } from "react"
import Choices, { reducedMotion, useDemo } from "./shared"

type Point = { x: number; y: number }

/** Three small interaction studies: lines that point, letters that gain weight, a wave that spreads. */
export default function LabsDemo() {
  const { labs } = useDemo()
  const [study, setStudy] = useState(0)
  const area = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const question = labs.questions[study]

  useEffect(() => {
    const box = area.current!
    const letters = Array.from(box.querySelectorAll<HTMLElement>("[data-letter]"))
    const context = canvas.current?.getContext("2d")
    const still = reducedMotion()
    const waves: (Point & { start: number })[] = []
    let size = { width: 0, height: 0 }
    let centers: Point[] = []
    let pointer: Point | null = null
    let smooth: Point | null = null
    let frame = 0
    let visible = false

    const measure = () => {
      const bounds = box.getBoundingClientRect()
      size = { width: bounds.width, height: bounds.height }
      centers = letters.map((letter) => {
        const rect = letter.getBoundingClientRect()
        return { x: rect.left - bounds.left + rect.width / 2, y: rect.top - bounds.top + rect.height / 2 }
      })
      if (canvas.current && context) {
        const ratio = Math.min(2, window.devicePixelRatio)
        canvas.current.width = size.width * ratio
        canvas.current.height = size.height * ratio
        context.setTransform(ratio, 0, 0, ratio, 0, 0)
      }
    }

    const draw = (now: number) => {
      const { width, height } = size
      // Until someone interacts, a slow path shows what the study does.
      const idle = still
        ? { x: width * 0.3, y: height * 0.5 }
        : { x: width * (0.5 + 0.38 * Math.sin(now / 1500)), y: height * (0.5 + 0.22 * Math.sin(now / 1050)) }
      const target = pointer ?? idle
      const ease = still ? 1 : 0.14
      smooth = smooth ? { x: smooth.x + (target.x - smooth.x) * ease, y: smooth.y + (target.y - smooth.y) * ease } : target

      if (study === 1) {
        const reach = Math.max(120, width * 0.2)
        letters.forEach((letter, index) => {
          const distance = Math.hypot(centers[index].x - smooth!.x, centers[index].y - smooth!.y)
          letter.style.fontVariationSettings = `"wght" ${Math.round(160 + 740 * Math.exp(-((distance / reach) ** 2)))}`
        })
      } else if (context) {
        context.clearRect(0, 0, width, height)
        const gap = width < 600 ? 27 : 38
        const columns = Math.floor(width / gap)
        const rows = Math.floor(height / gap)
        if (study === 2 && !pointer && !still && (!waves.length || now - waves[waves.length - 1].start > 2600)) waves.push({ ...idle, start: now })
        while (waves.length && now - waves[0].start > 3200) waves.shift()
        context.strokeStyle = context.fillStyle = "#ee2a62"
        context.lineWidth = 2
        context.lineCap = "round"

        for (let row = 0; row < rows; row++) {
          for (let column = 0; column < columns; column++) {
            const px = (width - (columns - 1) * gap) / 2 + column * gap
            const py = (height - (rows - 1) * gap) / 2 + row * gap
            if (study === 0) {
              const angle = Math.atan2(smooth.y - py, smooth.x - px)
              const near = Math.exp(-((Math.hypot(smooth.x - px, smooth.y - py) / (width * 0.26)) ** 2))
              const half = gap * (0.16 + near * 0.22)
              context.globalAlpha = 0.22 + near * 0.78
              context.beginPath()
              context.moveTo(px - Math.cos(angle) * half, py - Math.sin(angle) * half)
              context.lineTo(px + Math.cos(angle) * half, py + Math.sin(angle) * half)
              context.stroke()
            } else {
              const lift = waves.reduce((sum, wave) => {
                const age = (now - wave.start) / 3200
                const ring = Math.hypot(wave.x - px, wave.y - py) - age * width * 0.9
                return sum + Math.exp(-((ring / (gap * 1.7)) ** 2)) * (1 - age)
              }, 0)
              const strength = Math.min(1, lift)
              context.globalAlpha = 0.2 + strength * 0.8
              context.beginPath()
              context.arc(px, py, 2 + strength * gap * 0.34, 0, Math.PI * 2)
              context.fill()
            }
          }
        }
        context.globalAlpha = 1
      }
      frame = visible && (!still || waves.length) ? requestAnimationFrame(draw) : 0
    }
    const wake = () => {
      if (!frame && visible) frame = requestAnimationFrame(draw)
    }
    const locate = (event: PointerEvent) => {
      const bounds = box.getBoundingClientRect()
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
      wake()
    }
    const press = (event: PointerEvent) => {
      locate(event)
      if (study === 2) waves.push({ ...pointer!, start: performance.now() })
    }
    const leave = () => {
      pointer = null
    }

    measure()
    // Weights change the width of each letter, so positions come from the resting layout.
    document.fonts.ready.then(measure)
    const resize = new ResizeObserver(() => {
      measure()
      wake()
    })
    resize.observe(box)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      wake()
    })
    observer.observe(box)
    box.addEventListener("pointermove", locate)
    box.addEventListener("pointerdown", press)
    box.addEventListener("pointerleave", leave)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      box.removeEventListener("pointermove", locate)
      box.removeEventListener("pointerdown", press)
      box.removeEventListener("pointerleave", leave)
    }
  }, [study, question])

  return (
    <div className="demo demo-labs panel">
      <div className="labs-area" ref={area} key={study}>
        {study === 1 ? (
          <p className="labs-letters">
            <span className="sr-only">{question}</span>
            {question.split(" ").map((word, index) => (
              <span className="labs-word" key={index} aria-hidden="true">{Array.from(word).map((letter, item) => <span key={item} data-letter>{letter}</span>)}</span>
            ))}
          </p>
        ) : <canvas ref={canvas} aria-hidden="true" />}
      </div>
      <div className="labs-caption" aria-live="polite">
        {study === 1 ? null : <strong>{question}</strong>}
        <p className="demo-hint">{labs.hints[study]}</p>
      </div>
      <div className="toolbar">
        <Choices label={labs.label} options={labs.names} value={study} onChange={setStudy} icons={["cursor", "spark", "target"]} />
      </div>
    </div>
  )
}
