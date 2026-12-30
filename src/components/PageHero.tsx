import type { Division } from "../content"
import CodeTexture from "./CodeTexture"
import LabsDemo from "../demos/LabsDemo"
import MotionDemo from "../demos/MotionDemo"
import ToolsDemo from "../demos/ToolsDemo"
import WebDemo from "../demos/WebDemo"

const demos = { web: WebDemo, tools: ToolsDemo, motion: MotionDemo, labs: LabsDemo }

type Props = { name: string; title: string; intro: string; status: string; demo: Division }

export default function PageHero({ name, title, intro, status, demo }: Props) {
  const Demo = demos[demo]

  return (
    <section className={`page-hero surface area-${demo}`} aria-labelledby="page-title">
      {demo === "tools" ? <CodeTexture /> : null}
      <div className="hero-copy">
        <p className="eyebrow">Fatto {name}</p>
        <h1 id="page-title" tabIndex={-1}>{title}</h1>
        <p className="lead">{intro}</p>
        <p className="status">{status}</p>
      </div>
      <div className="stage"><Demo /></div>
    </section>
  )
}
