import Headline from "./Headline"
import Scene, { type SceneName } from "./Scene"

type Props = { name: string; title: string; intro: string; status?: string; scene?: SceneName }

export default function PageHero({ name, title, intro, status, scene }: Props) {
  return (
    <section className={`page-hero ${scene ? `page-hero-${scene}` : "page-hero-plain"}`} aria-labelledby="page-title">
      <div className="hero-copy">
        <p className="eyebrow">Fatto {name}</p>
        <h1 id="page-title" tabIndex={-1}><Headline text={title} /></h1>
        <p className="lead">{intro}</p>
        {status ? <p className="status">{status}</p> : null}
      </div>
      {scene ? <Scene name={scene} eager /> : null}
    </section>
  )
}
