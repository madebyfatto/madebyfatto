import type { Division, Locale } from "../content"
import { useSite } from "../site"
import Logo from "./Logo"

const whatIf: Record<Locale, string> = {
  "pt-BR": "E se",
  "en-US": "What if",
  "es-ES": "Y si",
  "fr-FR": "Et si",
  "it-IT": "E se",
}

/** One flat demonstration per area: a page that adapts, a list being used, a curve, an open sentence. */
export default function Visual({ name }: { name: Division }) {
  const { copy, locale } = useSite()

  if (name === "web") {
    return (
      <div className="visual visual-web" aria-hidden="true">
        <div className="frame">
          <Logo />
          <p>{copy.hero[0]} {copy.hero[1]}</p>
          <i />
        </div>
      </div>
    )
  }

  if (name === "tools") {
    return (
      <div className="visual visual-tools" aria-hidden="true">
        {copy.pages.tools.items.map((item) => <span key={item.title}>{item.title}</span>)}
      </div>
    )
  }

  if (name === "motion") {
    return (
      <svg className="visual visual-motion" viewBox="0 0 600 340" aria-hidden="true">
        <path d="M40 300C300 300 220 40 560 40" />
        <circle className="motion-end" cx="40" cy="300" r="7" />
        <circle className="motion-end" cx="560" cy="40" r="7" />
        <circle className="motion-dot" r="28" />
      </svg>
    )
  }

  return (
    <div className="visual visual-labs" aria-hidden="true">
      <span>{whatIf[locale]}</span>
      <i />
    </div>
  )
}
