import { useEffect, useRef, useState } from "react"
import Icon from "../components/Icon"
import { useSite } from "../site"
import Choices, { reducedMotion, useDemo } from "./shared"

const LENGTH = 2600
const curves = [
  (time: number) => time,
  (time: number) => (time < 0.5 ? 8 * time ** 4 : 1 - (-2 * time + 2) ** 4 / 2),
  (time: number) => 1 + 2.7 * (time - 1) ** 3 + 1.7 * (time - 1) ** 2,
]

/** A title animated on a real timeline: play it, drag it, or change the curve. */
export default function MotionDemo() {
  const { copy } = useSite()
  const { motion } = useDemo()
  const [time, setTime] = useState(1)
  const [playing, setPlaying] = useState(false)
  const [curve, setCurve] = useState(1)
  const stage = useRef<HTMLDivElement>(null)
  const words = copy.products[0].tagline.split(" ")
  const step = 0.5 / words.length

  // Plays once when it comes into view.
  useEffect(() => {
    if (reducedMotion() || !stage.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      setTime(0)
      setPlaying(true)
    }, { threshold: 0.6 })
    observer.observe(stage.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing) return
    let last = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const passed = Math.max(0, now - last) / LENGTH
      last = now
      setTime((value) => Math.min(1, value + passed))
      frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [playing])

  useEffect(() => {
    if (time >= 1) setPlaying(false)
  }, [time])

  const play = () => {
    if (!playing && time >= 1) setTime(0)
    setPlaying(!playing)
  }

  return (
    <div className="demo demo-motion panel">
      <div className="motion-stage" ref={stage} aria-hidden="true">
        <p>
          {words.map((word, index) => {
            const local = Math.min(1, Math.max(0, (time - index * step) / 0.5))
            const eased = curves[curve](local)
            return (
              <span key={index} style={{ opacity: Math.min(1, local * 4), transform: `translateY(${(1 - eased) * 90}%) scale(${0.7 + eased * 0.3})` }}>{word}</span>
            )
          })}
        </p>
      </div>
      <div className="timeline">
        {words.map((word, index) => (
          <div className="track" key={index} aria-hidden="true"><i style={{ left: `${index * step * 100}%` }}><b>{word}</b></i></div>
        ))}
        <div className="playhead" style={{ left: `${time * 100}%` }} aria-hidden="true" />
        <input type="range" min="0" max="1000" value={Math.round(time * 1000)} aria-label={motion.timeline} onChange={(event) => {
          setPlaying(false)
          setTime(Number(event.target.value) / 1000)
        }} />
      </div>
      <div className="toolbar">
        <button className="button motion-play" type="button" onClick={play}><Icon name="play" />{playing ? motion.pause : motion.play}</button>
        <Choices label={motion.label} options={motion.curves} value={curve} onChange={(next) => {
          setCurve(next)
          setTime(0)
          setPlaying(true)
        }} />
      </div>
    </div>
  )
}
