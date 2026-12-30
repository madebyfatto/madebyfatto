import { useEffect, useRef, useState } from "react"
import Logo from "../components/Logo"
import { useSite } from "../site"
import Choices, { reducedMotion, useDemo } from "./shared"

/** The same page goes from structure to content to design, at any screen width. */
export default function WebDemo() {
  const { copy } = useSite()
  const { web } = useDemo()
  const [stage, setStage] = useState(0)
  const [width, setWidth] = useState(100)
  const box = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])
  const stop = () => timers.current.forEach((timer) => window.clearTimeout(timer))

  // Goes through the three stages once, until someone takes over.
  useEffect(() => {
    if (reducedMotion()) return setStage(2)
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      timers.current = [1, 2].map((next) => window.setTimeout(() => setStage(next), next * 1300))
    }, { threshold: 0.5 })
    observer.observe(box.current!)
    return () => {
      observer.disconnect()
      stop()
    }
  }, [])

  return (
    <div className="demo demo-web">
      <div className="web-stage" ref={box}>
        <div className={`panel mini mini-${stage}`} style={{ width: `${width}%` }} aria-hidden="true">
          <div className="mini-body">
            <div className="mini-bar"><Logo /><span>Apps</span><span>Web</span><span>Tools</span></div>
            <div className="mini-hero">
              <p className="mini-title"><span>{copy.hero[0]} {copy.hero[1]}</span></p>
              <p className="mini-text"><span>{copy.support}</span></p>
              <p className="mini-button"><span>{copy.cta}</span></p>
            </div>
            <div className="mini-cards">
              {copy.products.map((product) => <div key={product.id}><b>{product.name}</b><span>{product.tagline}</span></div>)}
            </div>
          </div>
        </div>
      </div>
      <p className="measure" style={{ width: `${width}%` }} aria-hidden="true"><span>{Math.round(360 + ((width - 30) / 70) * 1080)} px</span></p>
      <div className="toolbar">
        <Choices label={web.label} options={web.stages} value={stage} onChange={(next) => {
          stop()
          setStage(next)
        }} />
        <label className="range">
          <span>{web.width}</span>
          <input type="range" min="30" max="100" value={width} onChange={(event) => setWidth(Number(event.target.value))} />
        </label>
      </div>
    </div>
  )
}
