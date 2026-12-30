import { useEffect, useRef, useState } from "react"
import SiteLook, { looks } from "../components/SiteLook"
import Choices, { reducedMotion, useDemo } from "./shared"

/** The same page in three art directions, on a computer or on a phone. */
export default function WebDemo() {
  const { web } = useDemo()
  const [look, setLook] = useState(0)
  const [previous, setPrevious] = useState(0)
  const [screen, setScreen] = useState(0)
  const box = useRef<HTMLDivElement>(null)
  const timer = useRef(0)
  const current = useRef(0)

  const show = (next: number) => {
    if (next === current.current) return
    setPrevious(current.current)
    current.current = next
    setLook(next)
  }

  // Goes through the directions until someone chooses one.
  useEffect(() => {
    if (reducedMotion()) return
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer.current)
      if (entry.isIntersecting && timer.current >= 0) timer.current = window.setInterval(() => show((current.current + 1) % looks.length), 3800)
    }, { threshold: 0.4 })
    observer.observe(box.current!)
    return () => {
      observer.disconnect()
      window.clearInterval(timer.current)
    }
  }, [])

  const stop = () => {
    window.clearInterval(timer.current)
    timer.current = -1
  }

  return (
    <div className="demo demo-web" ref={box}>
      <div className="web-stage">
        <div className={`browser ${screen ? "is-phone" : ""}`} aria-hidden="true">
          <div className="browser-bar"><i /><i /><i /></div>
          <div className="browser-page">
            <SiteLook look={looks[previous]} />
            <div className="browser-new" key={look}><SiteLook look={looks[look]} /></div>
          </div>
        </div>
      </div>
      <div className="web-controls">
        <Choices label={web.label} options={web.looks} value={look} onChange={(next) => {
          stop()
          show(next)
        }} />
        <Choices label={web.screen} options={web.screens} value={screen} onChange={(next) => {
          stop()
          setScreen(next)
        }} />
      </div>
    </div>
  )
}
