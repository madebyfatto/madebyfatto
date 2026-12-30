import ItemList from "../components/ItemList"
import { useSite } from "../site"

export default function About() {
  const { copy } = useSite()
  const page = copy.pages.about

  return (
    <>
      <section className="page-hero page-hero-plain" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow">{copy.aboutLabel}</p>
          <h1 id="page-title" tabIndex={-1}>{page.title}</h1>
          <p className="lead">{page.intro}</p>
        </div>
      </section>
      <section className="paper" aria-labelledby="values-title">
        <h2 id="values-title" data-reveal>{copy.values}</h2>
        <ItemList items={page.items} />
      </section>
    </>
  )
}
