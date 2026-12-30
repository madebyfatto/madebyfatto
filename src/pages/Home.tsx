import Headline from "../components/Headline"
import ProductTile from "../components/ProductTile"
import RouteLink from "../components/RouteLink"
import Scene from "../components/Scene"
import type { Division } from "../content"
import { routeLabel } from "../router"
import { useSite } from "../site"

const divisions: Division[] = ["web", "tools", "motion", "labs"]

export default function Home() {
  const { copy } = useSite()

  return (
    <>
      <section className="hero" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow">{copy.studio}</p>
          <h1 id="page-title" tabIndex={-1}>
            <span>{copy.hero[0]}</span> <span><Headline text={copy.hero[1]} /></span>
          </h1>
          <p className="lead">{copy.support}</p>
          <RouteLink className="button" to="apps">{copy.cta}</RouteLink>
        </div>
        <Scene name="hero" eager />
      </section>

      <div className="tiles">
        <ProductTile id="alvi" />
        <ProductTile id="zazlo" />
      </div>

      <section className="beyond" aria-labelledby="beyond-title">
        <div className="section-heading" data-reveal>
          <h2 id="beyond-title"><Headline text={copy.beyond} /></h2>
          <p className="lead">{copy.beyondIntro}</p>
        </div>
        <div className="division-grid">
          {divisions.map((division) => (
            <RouteLink key={division} className={`division division-${division}`} to={division}>
              <span className="division-copy">
                <span className="division-name">Fatto {routeLabel(division, copy.aboutLabel)}</span>
                <strong>{copy.pages[division].title}</strong>
                <span className="text-link">{copy.more}</span>
              </span>
              <Scene name={division} />
            </RouteLink>
          ))}
        </div>
      </section>

      <section className="closing" aria-labelledby="closing-title">
        <div className="section-heading" data-reveal>
          <h2 id="closing-title"><Headline text={copy.pages.about.title} /></h2>
          <p className="lead">{copy.pages.about.intro}</p>
          <RouteLink className="text-link" to="about">{copy.aboutLabel}</RouteLink>
        </div>
        <Scene name="sobre" />
      </section>
    </>
  )
}
