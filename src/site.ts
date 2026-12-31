import { createContext, useContext } from "react"
import { content, type Copy, type Locale } from "./content"
import type { Route } from "./router"

type Site = { copy: Copy; locale: Locale; route: Route; navigate: (route: Route, hash?: string) => void }

export const SiteContext = createContext<Site>({
  copy: content["pt-BR"],
  locale: "pt-BR",
  route: "home",
  navigate: () => {},
})

export const useSite = () => useContext(SiteContext)
