import type { Division } from "../content"
import LabsDemo from "../demos/LabsDemo"
import MotionDemo from "../demos/MotionDemo"
import ToolsDemo from "../demos/ToolsDemo"
import WebDemo from "../demos/WebDemo"

const demos = { web: WebDemo, tools: ToolsDemo, motion: MotionDemo, labs: LabsDemo }

type Props = { name: string; title: string; intro: string; status?: string; demo?: Division }

export default function PageHero({ name, title, intro, status, demo }: Props) {
  const Demo = demo ? demos[demo] : null

  return (
    <section className={`page-hero ${Demo ? "" : "page-hero-plain"}`} aria-labelledby="page-title">
      <div className="hero-copy">
        <p className="eyebrow">Fatto {name}</p>
        <h1 id="page-title" tabIndex={-1}>{title}</h1>
        <p className="lead">{intro}</p>
        {status ? <p className="status">{status}</p> : null}
      </div>
      {Demo ? <div className={`page-demo page-demo-${demo}`}><Demo /></div> : null}
    </section>
  )
}
