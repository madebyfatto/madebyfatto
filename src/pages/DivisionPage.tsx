import ItemList from "../components/ItemList"
import PageHero from "../components/PageHero"
import RouteLink from "../components/RouteLink"
import type { Division } from "../content"
import { navRoutes, routeLabel } from "../router"
import { useSite } from "../site"

export default function DivisionPage({ division }: { division: Division }) {
  const { copy } = useSite()
  const page = copy.pages[division]
  const next = navRoutes[navRoutes.indexOf(division) + 1]

  return (
    <>
      <PageHero
        name={routeLabel(division, copy.aboutLabel)}
        title={page.title}
        intro={page.intro}
        status={copy.preparing}
        visual={division}
      />
      <section className="paper">
        <ItemList items={page.items} />
      </section>
      <RouteLink className="next" to={next}>
        <span>{copy.next}</span>
        <strong>{next === "about" ? copy.aboutLabel : `Fatto ${routeLabel(next, copy.aboutLabel)}`}</strong>
      </RouteLink>
    </>
  )
}
