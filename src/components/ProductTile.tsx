import alviLogo from "../assets/alvi-logo-positive.png"
import zazloLogo from "../assets/zazlo-logo-dark-background.webp"
import { trackAnalyticsEvent } from "../analytics"
import { productInstagram } from "../contact"
import AlvinhoLogo from "./AlvinhoLogo"
import Icon from "./Icon"
import type { ProductId } from "../content"
import ProductDemo from "../demos/ProductDemos"
import { useSite } from "../site"
import RouteLink from "./RouteLink"

/** `full` shows the second demonstration, used on the Apps page. */
export default function ProductTile({ id, full = false }: { id: ProductId; full?: boolean }) {
  const { copy } = useSite()
  const showExample = id === "alvi" || full
  const product = copy.products.find((item) => item.id === id)!

  return (
    <section className={`tile surface tile-${id}`} id={full ? id : undefined} aria-labelledby={`${id}-title`}>
      <div className="tile-copy">
        <div className="tile-top">
          {id === "alvi" ? (
            <img className="wordmark-image" src={alviLogo} alt="Alvi" width="745" height="334" />
          ) : id === "zazlo" ? (
            <img className="wordmark-image" src={zazloLogo} alt="Zazlo" width="480" height="225" />
          ) : (
            <AlvinhoLogo />
          )}
          {productInstagram[id] ? (
            <a className="tile-instagram" href={productInstagram[id]} target="_blank" rel="noopener noreferrer" aria-label={`Instagram: ${product.name}`}><Icon name="instagram" /></a>
          ) : null}
          <p className="badge">{product.status}</p>
        </div>
        <h2 id={`${id}-title`}>{product.tagline}</h2>
        <p className="tile-text">{product.description}{showExample ? ` ${product.example}` : ""}</p>
        {full ? null : (
          <RouteLink
            className="text-link"
            to="apps"
            aria-label={`${copy.more}: ${product.name}`}
            onClick={() => id === "alvi" && trackAnalyticsEvent("click_alvi")}
          >
            {copy.more}
          </RouteLink>
        )}
      </div>
      <ProductDemo id={id} full={full} />
    </section>
  )
}
