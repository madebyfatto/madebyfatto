import type { Division } from "../content"
import { useDemo } from "../demos/shared"
import { useSite } from "../site"
import Icon from "./Icon"
import Logo from "./Logo"

/** One small piece of interface per area, shown on the Home. */
export default function Visual({ name }: { name: Division }) {
  const { copy } = useSite()
  const demo = useDemo()

  if (name === "web") {
    return (
      <span className="visual visual-web" aria-hidden="true">
        <span className="panel frame">
          <Logo />
          <span className="frame-title">{copy.hero[0]} {copy.hero[1]}</span>
          <span className="frame-text">{copy.support}</span>
          <i />
          <span className="frame-cards"><b /><b /><b /></span>
        </span>
      </span>
    )
  }

  if (name === "tools") {
    return (
      <span className="visual visual-tools panel" aria-hidden="true">
        {copy.pages.tools.items.map((item) => (
          <span className="row" key={item.title}><span>{item.title}</span><Icon name="check" /><Icon name="right" /></span>
        ))}
      </span>
    )
  }

  if (name === "motion") {
    return (
      <span className="visual visual-motion panel" aria-hidden="true">
        <svg viewBox="0 0 320 170">
          <path className="grid-line" d="M20 20H300M20 63H300M20 107H300M20 150H300M20 20V150M113 20V150M207 20V150M300 20V150" />
          <path className="handle" d="M20 150H160M300 20H160" />
          <path className="curve" d="M20 150C160 150 160 20 300 20" />
          <circle className="handle-end" cx="160" cy="150" r="5" />
          <circle className="handle-end" cx="160" cy="20" r="5" />
          <circle className="motion-dot" r="9" />
        </svg>
      </span>
    )
  }

  return (
    <span className="visual visual-labs" aria-hidden="true">
      {demo.labs.questions.map((question, index) => (
        <span className="panel" key={question}><Icon name={index === 0 ? "spark" : index === 1 ? "cursor" : "flask"} />{question}</span>
      ))}
    </span>
  )
}
