import ProductTile from "../components/ProductTile"
import RouteLink from "../components/RouteLink"
import Statement from "../components/Statement"
import Visual from "../components/Visual"
import type { Division } from "../content"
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
      </section>

      <div className="tiles">
        <ProductTile id="alvi" />
        <ProductTile id="zazlo" />
      </div>

      <section className="beyond" aria-labelledby="beyond-title">
        <h2 id="beyond-title" data-reveal>{copy.beyond}</h2>
        <div className="division-grid">
          {divisions.map((division) => (
            <RouteLink key={division} className="division" to={division}>
              <span className="division-copy">
                <span className="division-name">Fatto {routeLabel(division, copy.aboutLabel)}</span>
                <strong>{copy.pages[division].title}</strong>
              </span>
              <Visual name={division} />
            </RouteLink>
          ))}
        </div>
      </section>

      <section className="closing" aria-label={copy.aboutLabel}>
        <Statement text={copy.pages.about.intro} />
        <RouteLink className="text-link" to="about">{copy.aboutLabel}</RouteLink>
      </section>
    </>
  )
}
