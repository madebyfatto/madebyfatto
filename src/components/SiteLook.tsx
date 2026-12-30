import { useSite } from "../site"
import Logo from "./Logo"

export const looks = ["editorial", "night", "color"] as const
export type Look = (typeof looks)[number]

/** One page of the Fatto, in three art directions. The words are the same, everything else changes. */
export default function SiteLook({ look }: { look: Look }) {
  const { copy } = useSite()

  return (
    <span className={`look look-${look}`}>
      <span className="look-page">
        <span className="look-bar"><Logo /><span>Apps</span><span>Web</span><span>Tools</span></span>
        <span className="look-title"><span>{copy.hero[0]}</span> <span>{copy.hero[1]}</span></span>
        <span className="look-text">{copy.support}</span>
        <span className="look-button">{copy.cta}</span>
        <span className="look-art"><i /><i /><i /><i /></span>
        <span className="look-list">
          {copy.products.map((product) => <span key={product.id}><b>{product.name}</b><span>{product.tagline}</span></span>)}
        </span>
      </span>
    </span>
  )
}
