import LiveTexture from "../components/LiveTexture"
import ProductTile from "../components/ProductTile"
import { useSite } from "../site"

export default function Apps() {
  const page = useSite().copy.pages.apps

  return (
    <>
      <section className="plain-hero surface" aria-labelledby="page-title">
        <LiveTexture name="apps" />
        <p className="eyebrow">Fatto Apps</p>
        <h1 id="page-title" tabIndex={-1}>{page.title}</h1>
        <p className="lead">{page.intro}</p>
      </section>
      <div className="tiles is-rows">
        <ProductTile id="alvi" full />
        <ProductTile id="zazlo" full />
        <ProductTile id="alvinho" full />
      </div>
      <p className="page-note">{page.note}</p>
    </>
  )
}
