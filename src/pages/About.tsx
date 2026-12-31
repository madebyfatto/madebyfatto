import alviIcon from "../assets/alvi-mark.png"
import zazloIcon from "../assets/zazlo-icon.webp"
import AlvinhoIcon from "../components/AlvinhoIcon"
import AreaTexture from "../components/AreaTexture"
import Drawing from "../components/Drawing"
import RouteLink from "../components/RouteLink"
import ValueFigure from "../components/ValueFigure"
import type { Division } from "../content"
import { routeLabel } from "../router"
import { useSite } from "../site"

const divisions: Division[] = ["web", "tools", "motion", "labs"]

export default function About() {
  const { copy } = useSite()
  const page = copy.pages.about

  return (
    <>
      <section className="plain-hero area-about" aria-labelledby="page-title">
        <Drawing name="about" />
        <p className="eyebrow">{copy.aboutLabel}</p>
        <h1 id="page-title" tabIndex={-1}>{page.title}</h1>
        <p className="lead">{page.intro}</p>
      </section>

      <section className="values" aria-label={copy.values}>
        {page.items.map((item, index) => (
          <article key={item.title} className="value">
            <ValueFigure index={index} />
            <div>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="fronts" aria-labelledby="fronts-title">
        <h2 id="fronts-title">{copy.whatWeDo}</h2>
        <div className="fronts-grid">
          <RouteLink className="front front-apps" to="apps">
            <span className="front-marks" aria-hidden="true">
              <img src={alviIcon} alt="" width="1080" height="1080" />
              <img src={zazloIcon} alt="" width="240" height="240" />
              <AlvinhoIcon />
            </span>
            <span className="front-copy"><strong>Fatto Apps</strong><span>{copy.pages.apps.title}</span></span>
          </RouteLink>
          {divisions.map((division) => (
            <RouteLink key={division} className={`front surface area-${division} ${division === "web" ? "web-night" : ""}`} to={division}>
              <AreaTexture name={division} />
              <span className="front-copy"><strong>Fatto {routeLabel(division, copy.aboutLabel)}</strong><span>{copy.pages[division].title}</span></span>
            </RouteLink>
          ))}
        </div>
      </section>
    </>
  )
}
