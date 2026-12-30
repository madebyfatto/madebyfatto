import CodeTexture from "../components/CodeTexture"
import ProductTile from "../components/ProductTile"
import RouteLink from "../components/RouteLink"
import Statement from "../components/Statement"
import Visual from "../components/Visual"
import type { Division } from "../content"
import BuilderDemo from "../demos/BuilderDemo"
import { routeLabel } from "../router"
import { useSite } from "../site"

const divisions: Division[] = ["web", "tools", "motion", "labs"]

export default function Home() {
  const { copy } = useSite()

  return (
    <>
      <section className="hero" aria-labelledby="page-title">
        <h1 id="page-title" tabIndex={-1}>
          <span>{copy.hero[0]}</span> <span className="hero-built">{copy.hero[1]}</span>
        </h1>
        <p className="lead">{copy.support}</p>
        <RouteLink className="button" to="apps">{copy.cta}</RouteLink>
        <div className="stage hero-stage"><BuilderDemo /></div>
      </section>

      <div className="tiles">
        <ProductTile id="alvi" />
        <ProductTile id="zazlo" />
      </div>

      <section className="beyond" aria-labelledby="beyond-title">
        <h2 id="beyond-title">{copy.beyond}</h2>
        <p className="lead">{copy.beyondIntro}</p>
        <div className="division-grid">
          {divisions.map((division) => (
            <RouteLink key={division} className={`division surface area-${division}`} to={division}>
              {division === "tools" ? <CodeTexture /> : null}
              <span className="division-copy">
                <span className="eyebrow">Fatto {routeLabel(division, copy.aboutLabel)}</span>
                <strong>{copy.pages[division].title}</strong>
              </span>
              <span className="stage"><Visual name={division} /></span>
            </RouteLink>
          ))}
        </div>
      </section>

      <section className="closing" aria-label={copy.aboutLabel}>
        <Statement text={copy.pages.about.intro} />
        <RouteLink className="button" to="about">{copy.aboutLabel}</RouteLink>
      </section>
    </>
  )
}
