import { useState } from "react"
import LabsField from "../components/LabsField"
import Choices, { useDemo } from "./shared"

/** Three small interaction studies made with the same swarm of light. */
export default function LabsDemo() {
  const { labs } = useDemo()
  const [study, setStudy] = useState(0)
  // The start of the question, in large letters: "What if?".
  const letters = `${labs.questions[1].split(" ").slice(0, 2).join("\u00a0")}?`
  const question = labs.questions[study]

  return (
    <div className="demo demo-labs">
      <div className="labs-area" />
      <LabsField study={study} text={letters} />
      <div className="labs-caption" aria-live="polite">
        <strong>{question}</strong>
        <p className="demo-hint">{labs.hints[study]}</p>
      </div>
      <div className="toolbar">
        <Choices label={labs.label} options={labs.names} value={study} onChange={setStudy} icons={["cursor", "spark", "target"]} />
      </div>
    </div>
  )
}
