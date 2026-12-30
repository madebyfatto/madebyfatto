import { useEffect, useState } from "react"
import alviLogo from "../assets/alvi-logo-positive.png"
import zazloIcon from "../assets/zazlo-icon.webp"
import AreaTexture from "../components/AreaTexture"
import RouteLink from "../components/RouteLink"
import ValueField from "../components/ValueField"
import { looks } from "../components/SiteLook"
import WebBackdrop from "../components/WebBackdrop"
import type { Division } from "../content"
import { reducedMotion } from "../demos/shared"
import { routeLabel } from "../router"
import { useSite } from "../site"

const divisions: Division[] = ["web", "tools", "motion", "labs"]

export default function About() {
  const { copy } = useSite()
  const page = copy.pages.about
  const [value, setValue] = useState(0)
  const [auto, setAuto] = useState(() => !reducedMotion())

  // Goes through the values until someone chooses one.
  useEffect(() => {
    if (!auto) return
    const timer = window.setInterval(() => setValue((current) => (current + 1) % page.items.length), 5200)
    return () => window.clearInterval(timer)
  }, [auto, page.items.length])

  return (
    <>
      <section className="about surface" aria-labelledby="page-title">
        <ValueField value={value} />
        <div className="about-top">
          <div className="hero-copy">
            <p className="eyebrow">{copy.aboutLabel}</p>
            <h1 id="page-title" tabIndex={-1}>{page.title}</h1>
            <p className="lead">{page.intro}</p>
          </div>
          <div className="about-figure" data-figure />
        </div>
        <div className="about-values" role="group" aria-label={copy.values}>
          {page.items.map((item, index) => (
            <button key={item.title} type="button" className={auto ? "is-auto" : undefined} aria-pressed={index === value} onClick={() => {
              setAuto(false)
              setValue(index)
            }}>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="fronts" aria-labelledby="fronts-title">
        <h2 id="fronts-title">{copy.whatWeDo}</h2>
        <div className="fronts-grid">
          <RouteLink className="front front-apps" to="apps">
            <span className="front-marks" aria-hidden="true">
              <img src={alviLogo} alt="" width="745" height="334" />
              <img src={zazloIcon} alt="" width="240" height="240" />
            </span>
            <span className="front-copy"><strong>Fatto Apps</strong><span>{copy.pages.apps.title}</span></span>
          </RouteLink>
          {divisions.map((division) => (
            <RouteLink key={division} className={`front surface area-${division}`} to={division}>
              {division === "web" ? <WebBackdrop look={looks[0]} /> : <AreaTexture name={division} />}
              <span className="front-copy"><strong>Fatto {routeLabel(division, copy.aboutLabel)}</strong><span>{copy.pages[division].title}</span></span>
            </RouteLink>
          ))}
        </div>
      </section>
    </>
  )
}
