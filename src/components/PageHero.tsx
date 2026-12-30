import { useState } from "react"
import type { Division } from "../content"
import LabsDemo from "../demos/LabsDemo"
import MotionDemo from "../demos/MotionDemo"
import ToolsDemo from "../demos/ToolsDemo"
import WebDemo from "../demos/WebDemo"
import AreaTexture from "./AreaTexture"
import { looks } from "./SiteLook"

const demos = { tools: ToolsDemo, motion: MotionDemo, labs: LabsDemo }

type Props = { name: string; title: string; intro: string; status: string; demo: Division }

export default function PageHero({ name, title, intro, status, demo }: Props) {
  const [look, setLook] = useState(0)
  const Demo = demo === "web" ? null : demos[demo]

  return (
    <section className={`page-hero surface area-${demo} ${demo === "web" ? `web-${looks[look]}` : ""}`} data-tone={demo === "motion" || (demo === "web" && looks[look] !== "night") ? "light" : "dark"} aria-labelledby="page-title">
      {demo === "labs" ? null : <AreaTexture name={demo} look={look} />}
      <div className="hero-copy">
        <p className="eyebrow">Fatto {name}</p>
        <h1 id="page-title" tabIndex={-1}>{title}</h1>
        <p className="lead">{intro}</p>
        <p className="badge">{status}</p>
      </div>
      <div className="stage">{Demo ? <Demo /> : <WebDemo look={look} onLook={setLook} />}</div>
    </section>
  )
}
