import { useState } from "react"
import { useSite } from "../site"
import { Menu } from "./shared"

export default function ValuesDemo() {
  const { copy } = useSite()
  const [value, setValue] = useState(0)
  const { items } = copy.pages.about

  return (
    <div className="demo demo-values panel">
      <h2>{copy.values}</h2>
      <p className="value-text" aria-live="polite"><span key={value}>{items[value].text}</span></p>
      <Menu label={copy.values} options={items.map((item) => item.title)} value={value} onChange={setValue} />
    </div>
  )
}
