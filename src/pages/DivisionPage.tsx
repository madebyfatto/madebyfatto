import type { IconName } from "../components/Icon"
import ItemList from "../components/ItemList"
import PageHero from "../components/PageHero"
import RouteLink from "../components/RouteLink"
import type { Division } from "../content"
import { navRoutes, routeLabel } from "../router"
import { useSite } from "../site"

const icons: Record<Division, IconName[]> = {
  web: ["site", "page", "grid", "code"],
  tools: ["spark", "layers", "flow", "blocks"],
  motion: ["film", "play", "curve", "clock"],
  labs: ["flask", "spark", "cursor", "rise"],
}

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
        demo={division}
      />
      <section className={`items area-${division}`}>
        <ItemList items={page.items} icons={icons[division]} />
      </section>
      <RouteLink className="next" to={next}>
        <span>{copy.next}</span>
        <strong>{next === "about" ? copy.aboutLabel : `Fatto ${routeLabel(next, copy.aboutLabel)}`}</strong>
      </RouteLink>
    </>
  )
}
