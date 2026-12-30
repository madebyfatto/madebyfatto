import ValuesDemo from "../demos/ValuesDemo"
import { useSite } from "../site"

export default function About() {
  const { copy } = useSite()
  const page = copy.pages.about

  return (
    <section className="page-hero surface about-hero" aria-labelledby="page-title">
      <div className="hero-copy">
        <p className="eyebrow">{copy.aboutLabel}</p>
        <h1 id="page-title" tabIndex={-1}>{page.title}</h1>
        <p className="lead">{page.intro}</p>
      </div>
      <div className="stage"><ValuesDemo /></div>
    </section>
  )
}
