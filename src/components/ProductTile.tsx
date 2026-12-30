import alviLogo from "../assets/alvi-logo-positive.png"
import { trackAnalyticsEvent } from "../analytics"
import type { ProductId } from "../content"
import { useSite } from "../site"
import RouteLink from "./RouteLink"

/** `full` adds the longer explanation used on the Apps page. */
export default function ProductTile({ id, full = false }: { id: ProductId; full?: boolean }) {
  const { copy } = useSite()
  const product = copy.products.find((item) => item.id === id)!

  return (
    <section className={`tile tile-${id}`} id={full ? id : undefined} aria-labelledby={`${id}-title`}>
      <div className="tile-copy" data-reveal>
        {id === "alvi" ? (
          <img className="wordmark-image" src={alviLogo} alt="Alvi" width="745" height="334" />
        ) : (
          <p className="tile-name">{product.name}</p>
        )}
        <h2 id={`${id}-title`}>{product.tagline}</h2>
        <p className="tile-text">{product.description}</p>
        {full ? <p className="tile-example">{product.example}</p> : null}
        <p className="status">{product.status}</p>
        {full ? null : (
          <RouteLink
            className="text-link"
            to="apps"
            hash={`#${id}`}
            aria-label={`${copy.more}: ${product.name}`}
            onClick={() => id === "alvi" && trackAnalyticsEvent("click_alvi")}
          >
            {copy.more}
          </RouteLink>
        )}
      </div>
      {id === "alvi" ? (
        <div className="alvi-dots" aria-hidden="true"><i /><i /></div>
      ) : (
        <p className="tile-wordmark" aria-hidden="true">{product.name.toLowerCase()}{id === "zazlo" ? "." : ""}</p>
      )}
    </section>
  )
}
