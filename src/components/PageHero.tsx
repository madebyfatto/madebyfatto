import type { Division } from "../content"
import Visual from "./Visual"

type Props = { name: string; title: string; intro: string; status?: string; visual?: Division }

export default function PageHero({ name, title, intro, status, visual }: Props) {
  return (
    <section className={`page-hero ${visual ? "" : "page-hero-plain"}`} aria-labelledby="page-title">
      <div className="hero-copy">
        <p className="eyebrow">Fatto {name}</p>
        <h1 id="page-title" tabIndex={-1}>{title}</h1>
        <p className="lead">{intro}</p>
        {status ? <p className="status">{status}</p> : null}
      </div>
      {visual ? <div className="page-visual"><Visual name={visual} /></div> : null}
    </section>
  )
}
