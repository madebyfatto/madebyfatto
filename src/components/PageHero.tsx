import { useState } from "react"
import type { Division } from "../content"
import LabsDemo from "../demos/LabsDemo"
import MotionDemo from "../demos/MotionDemo"
import ToolsDemo from "../demos/ToolsDemo"
import WebDemo from "../demos/WebDemo"
import AreaTexture from "./AreaTexture"
import Drawing from "./Drawing"
import { looks } from "./SiteLook"

const demos = { tools: ToolsDemo, motion: MotionDemo, labs: LabsDemo }

type Props = { name: string; title: string; intro: string; status: string; demo: Division }

export default function PageHero({ name, title, intro, status, demo }: Props) {
  const [look, setLook] = useState(0)
  const Demo = demo === "web" ? null : demos[demo]

  return (
    <>
      <section className={`plain-hero area-${demo}`} aria-labelledby="page-title">
        <Drawing name={demo} />
        <p className="eyebrow">Fatto {name}</p>
        <h1 id="page-title" tabIndex={-1}>{title}</h1>
        <p className="lead">{intro}</p>
        <p className="badge">{status}</p>
      </section>
      <div className="tiles is-rows">
        <div className={`demo-tile surface area-${demo} ${demo === "web" ? `web-${looks[look]}` : ""}`}>
          {demo === "labs" ? null : <AreaTexture name={demo} look={look} />}
          <div className="stage">{Demo ? <Demo /> : <WebDemo look={look} onLook={setLook} />}</div>
        </div>
      </div>
    </>
  )
}
