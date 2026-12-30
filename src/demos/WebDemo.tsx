import { useRef, useState } from "react"
import SiteLook, { looks } from "../components/SiteLook"
import Choices, { reducedMotion, useDemo } from "./shared"

/** The same page in three art directions, on a computer or on a phone. */
export default function WebDemo({ look, onLook }: { look: number; onLook: (look: number) => void }) {
  const { web } = useDemo()
  const [previous, setPrevious] = useState(look)
  const [screen, setScreen] = useState(0)
  const [moving, setMoving] = useState(false)
  const current = useRef(look)

  const show = (next: number) => {
    if (next === current.current) return
    setPrevious(current.current)
    current.current = next
    onLook(next)
  }

  return (
    <div className="demo demo-web">
      <div className="web-stage">
        <div className={`browser ${screen ? "is-phone" : ""} ${moving ? "is-moving" : ""}`} aria-hidden="true">
          <div className="browser-bar"><i /><i /><i /></div>
          <div className="browser-page">
            <SiteLook look={looks[previous]} />
            <div className="browser-new" key={look}><SiteLook look={looks[look]} /></div>
          </div>
        </div>
      </div>
      <div className="web-controls">
        <Choices label={web.label} options={web.looks} value={look} onChange={show} />
        <Choices label={web.screen} options={web.screens} value={screen} onChange={(next) => {
          if (next === screen) return
          // The words leave while the window changes size, and come back already in place.
          setMoving(true)
          setScreen(next)
          window.setTimeout(() => setMoving(false), reducedMotion() ? 0 : 620)
        }} />
      </div>
    </div>
  )
}
