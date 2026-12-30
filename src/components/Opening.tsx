import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react"
import alviIcon from "../assets/alvi-mark.png"
import zazloIcon from "../assets/zazlo-icon.webp"
import type { Division } from "../content"
import { reducedMotion, useDemo } from "../demos/shared"
import AlvinhoIcon from "./AlvinhoIcon"
import CodeTexture from "./CodeTexture"

const scenes: ("apps" | Division)[] = ["apps", "web", "tools", "motion", "labs"]
const names = { apps: "Apps", web: "Web", tools: "Tools", motion: "Motion", labs: "Labs" }
/** The header is white over these and black over the others. */
const dark = ["apps", "tools", "labs"]
const PACE = 1250

// Plays by itself once for each visit, not every time someone returns to the Home.
let played = false

type Spot = { x: number; y: number; radius: number }
const circle = ({ x, y }: Spot, radius: number) => `circle(${radius}px at ${x}px ${y}px)`
const spotOf = (element: Element): Spot => {
  const box = element.getBoundingClientRect()
  return { x: box.left + box.width / 2, y: box.top + box.height / 2, radius: box.width / 2 }
}

/**
 * The full stop of "Se constrói." opens and shows what the Fatto builds, one world for each area.
 * Every world grows out of the full stop of the previous one, and the last goes back to the phrase.
 */
export default function Opening({ dot }: { dot: RefObject<HTMLElement | null> }) {
  const { opening } = useDemo()
  const [playing, setPlaying] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const replay = useRef<HTMLButtonElement>(null)

  // The full stop itself is the button that plays the opening again.
  useEffect(() => {
    const place = () => {
      const button = replay.current!
      const area = button.offsetParent!.getBoundingClientRect()
      const spot = spotOf(dot.current!)
      button.style.left = `${spot.x - area.left - button.offsetWidth / 2}px`
      button.style.top = `${spot.y - area.top - button.offsetHeight / 2}px`
    }
    const resize = new ResizeObserver(place)
    resize.observe(replay.current!.offsetParent!)
    document.fonts.ready.then(() => replay.current && place())
    const settle = window.setTimeout(place, 1400)
    return () => {
      resize.disconnect()
      window.clearTimeout(settle)
    }
  }, [dot])

  useEffect(() => {
    if (played || reducedMotion()) return
    const timer = window.setTimeout(() => {
      if (played || document.hidden || window.scrollY > 60 || document.documentElement.classList.contains("menu-open")) return
      played = true
      setPlaying(true)
    }, 1500)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!playing) return
    const root = document.documentElement
    const layers = Array.from(stage.current!.querySelectorAll<HTMLElement>(".world"))
    const timers: number[] = []
    let over = false

    const close = () => {
      if (over) return
      over = true
      timers.forEach(window.clearTimeout)
      delete root.dataset.opening
      setPlaying(false)
    }
    // Whoever wants to move on is never held back.
    const skip = () => {
      if (over) return
      timers.forEach(window.clearTimeout)
      delete root.dataset.opening
      const fade = stage.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: "forwards" })
      if (fade) fade.onfinish = close
      else close()
    }

    const start = () => {
      if (over || !dot.current) return
      const spots = [spotOf(dot.current), ...layers.map((layer) => spotOf(layer.querySelector(".world-dot")!))]
      const reach = (spot: Spot) => Math.hypot(Math.max(spot.x, innerWidth - spot.x), Math.max(spot.y, innerHeight - spot.y)) + 4
      const easing = "cubic-bezier(0.72, 0, 0.16, 1)"

      root.dataset.opening = "light"
      layers.forEach((layer, index) => {
        timers.push(window.setTimeout(() => {
          layer.classList.add("is-on")
          layer.animate([{ clipPath: circle(spots[index], spots[index].radius) }, { clipPath: circle(spots[index], reach(spots[index])) }], { duration: 860, easing, fill: "forwards" })
          timers.push(window.setTimeout(() => {
            root.dataset.opening = dark.includes(scenes[index]) ? "dark" : "light"
          }, 480))
        }, index * PACE))
      })
      timers.push(window.setTimeout(() => {
        const last = layers[layers.length - 1]
        layers.slice(0, -1).forEach((layer) => (layer.style.visibility = "hidden"))
        last.classList.add("is-leaving")
        timers.push(window.setTimeout(() => {
          root.dataset.opening = "light"
        }, 420))
        last.animate([{ clipPath: circle(spots[0], reach(spots[0])) }, { clipPath: circle(spots[0], spots[0].radius) }], { duration: 900, easing, fill: "forwards" }).onfinish = close
      }, layers.length * PACE + 250))
    }

    Promise.all([document.fonts.load('400 100px "Instrument Serif"'), document.fonts.ready]).then(start)
    const events = ["wheel", "touchmove", "keydown", "pointerdown", "resize"] as const
    events.forEach((name) => window.addEventListener(name, skip, { passive: true }))
    return () => {
      over = true
      timers.forEach(window.clearTimeout)
      delete root.dataset.opening
      events.forEach((name) => window.removeEventListener(name, skip))
    }
  }, [playing, dot])

  return (
    <>
      <button ref={replay} className="opening-replay" type="button" aria-label={opening.replay} title={opening.replay} onClick={() => {
        if (reducedMotion()) return
        window.scrollTo({ top: 0, behavior: "instant" })
        setPlaying(true)
      }} />
      {playing ? (
        <div className="opening" ref={stage} aria-hidden="true">
          {scenes.map((scene, index) => (
            <div className={`world world-${scene}`} key={scene} style={{ "--count": opening.words[index].length } as CSSProperties}>
              {scene === "apps" ? <div className="world-icons"><img src={alviIcon} alt="" /><img src={zazloIcon} alt="" /><AlvinhoIcon /></div> : null}
              {scene === "tools" ? <CodeTexture /> : null}
              <p className="world-name">Fatto {names[scene]}</p>
              <p className="world-word">
                {scene === "motion" ? [-3, -2, -1, 1, 2, 3].map((step) => <span className="world-echo" key={step} style={{ "--step": step } as CSSProperties}>{opening.words[index]}</span>) : null}
                <span className="world-letters">
                  {Array.from(opening.words[index]).map((letter, item) => <span key={item} style={{ "--item": item, "--turn": `${((item * 73) % 120) - 60}deg`, "--fall": `${((item * 47) % 90) - 45}vh` } as CSSProperties}>{letter}</span>)}
                </span>
                <i className="world-dot" />
                {scene === "web" ? (
                  <span className="world-frame">
                    <i /><i /><i /><i />
                    <svg viewBox="0 0 24 24"><path d="M4 2.5 20 11l-7 2.2L9.6 20Z" /></svg>
                  </span>
                ) : null}
              </p>
            </div>
          ))}
        </div>
      ) : null}
    </>
  )
}
