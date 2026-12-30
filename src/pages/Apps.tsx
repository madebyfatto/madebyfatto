import PageHero from "../components/PageHero"
import ProductTile from "../components/ProductTile"
import { useSite } from "../site"

export default function Apps() {
  const page = useSite().copy.pages.apps

  return (
    <>
      <PageHero name="Apps" title={page.title} intro={page.intro} />
      <div className="tiles">
        <ProductTile id="alvi" full />
        <ProductTile id="zazlo" full />
        <ProductTile id="alvinho" full />
      </div>
      <p className="page-note">{page.note}</p>
    </>
  )
}
