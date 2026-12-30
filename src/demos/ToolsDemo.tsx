import { useState } from "react"
import { useDemo } from "./shared"

/** Each criterion of a skill rewrites its own part of a generic sentence. */
export default function ToolsDemo() {
  const { tools } = useDemo()
  const [on, setOn] = useState([false, false, false])
  const [cliche, subject, detail] = tools.rules.map((rule, index) => (on[index] ? rule.after : rule.before))
  const parts = [cliche, subject, tools.middle, detail]
  const first = parts.findIndex(Boolean)
  const count = parts.join("").trim().split(/\s+/).length

  return (
    <div className="demo demo-tools panel">
      <p className="tools-text" aria-live="polite">
        {parts.map((part, index) => {
          const rule = index === 3 ? 2 : index === 2 ? null : index
          const changed = rule !== null && on[rule]
          return (
            <span key={`${index}-${part.trim()}`} className={rule === null ? "" : changed ? "is-new" : "is-draft"}>
              {index === first ? part.charAt(0).toUpperCase() + part.slice(1) : part}
            </span>
          )
        })}
      </p>
      <div className="tools-side">
        <p className="panel-title">{tools.label}</p>
        <div className="menu-list" role="group" aria-label={tools.label}>
          {tools.rules.map((rule, index) => (
            <button className="row" key={rule.name} type="button" aria-pressed={on[index]} onClick={() => setOn((list) => list.map((value, item) => (item === index ? !value : value)))}>
              <span>{rule.name}</span><i aria-hidden="true" />
            </button>
          ))}
        </div>
        <p className="demo-hint">{tools.words(count)}</p>
      </div>
    </div>
  )
}
