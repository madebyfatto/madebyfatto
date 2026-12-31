import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { applyAnalyticsConsent, getStoredConsent, saveConsent, trackAnalyticsEvent, trackPageView } from "./analytics"
import Consent from "./components/Consent"
import Footer from "./components/Footer"
import Header from "./components/Header"
import { content, type Locale } from "./content"
import { reducedMotion } from "./demos/shared"
import About from "./pages/About"
import Apps from "./pages/Apps"
import DivisionPage from "./pages/DivisionPage"
import Home from "./pages/Home"
import { getRoute, paths, routeLabel, type Route } from "./router"
import { SiteContext } from "./site"

const LOCALE_STORAGE_KEY = "fatto-locale"
const SITE_URL = "https://madebyfatto.com.br"

function getStoredLocale(): Locale {
  try {
    const locale = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    return locale && Object.keys(content).includes(locale) ? (locale as Locale) : "pt-BR"
  } catch {
    return "pt-BR"
  }
}

/** One page leaves and the next one rises into its place. */
function changePage(update: () => void) {
  if (document.startViewTransition && !reducedMotion()) document.startViewTransition(update)
  else update()
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(getStoredLocale)
  const [route, setRoute] = useState<Route>(getRoute)
  const [consentOpen, setConsentOpen] = useState(() => getStoredConsent() === null)
  const navigated = useRef(false)
  const firstView = useRef(true)
  const copy = content[locale]

  const navigate = useCallback((next: Route, hash = "") => {
    const url = paths[next] + hash
    const samePage = window.location.pathname === paths[next]
    if (window.location.pathname + window.location.hash !== url) {
      // Going back returns to the same point of the page.
      window.history.replaceState({ scroll: window.scrollY }, "")
      window.history.pushState(null, "", url)
    }
    if (samePage) return window.scrollTo({ top: 0, behavior: reducedMotion() ? "instant" : "smooth" })
    navigated.current = true
    changePage(() => {
      flushSync(() => setRoute(next))
      if (!hash) window.scrollTo({ top: 0, behavior: "instant" })
    })
  }, [])

  const changeLocale = (next: Locale) => {
    setLocale(next)
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next)
    } catch {
      // The page remains fully usable when browser storage is unavailable.
    }
  }

  const decideConsent = (analytics: boolean) => {
    const consent = analytics ? "granted" : "denied"
    saveConsent(consent)
    applyAnalyticsConsent(consent)
    setConsentOpen(false)
  }

  useEffect(() => {
    window.history.scrollRestoration = "manual"
    const onPopState = (event: PopStateEvent) => changePage(() => {
      flushSync(() => setRoute(getRoute()))
      window.scrollTo({ top: event.state?.scroll ?? 0, behavior: "instant" })
    })
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  // Runs before paint, so a link to one product opens the page already in place.
  useLayoutEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" })
  }, [route])

  useLayoutEffect(() => {
    document.documentElement.lang = locale
    document.title = route === "home"
      ? `Fatto - ${copy.footer.replace(/\.$/, "")}`
      : route === "about" ? `Fatto - ${copy.aboutLabel}` : `Fatto ${routeLabel(route, copy.aboutLabel)} - ${copy.pages[route].title.replace(/\.$/, "")}`
    document.querySelector('meta[name="description"]')?.setAttribute("content", route === "home" ? copy.support : copy.pages[route].intro)
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", `${SITE_URL}${paths[route]}`)
  }, [route, locale, copy])

  useEffect(() => {
    if (firstView.current) {
      firstView.current = false
      const consent = getStoredConsent()
      if (consent) applyAnalyticsConsent(consent)
      return
    }
    trackPageView()
    if (route === "apps") trackAnalyticsEvent("navigation_products")
    if (route === "about") trackAnalyticsEvent("navigation_vision")
    if (navigated.current) document.getElementById("page-title")?.focus({ preventScroll: true })
    navigated.current = false
  }, [route])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add("is-visible")
        observer.unobserve(entry.target)
      }),
      { threshold: 0.15 },
    )
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [route, locale])

  return (
    <SiteContext.Provider value={{ copy, locale, route, navigate }}>
      <a className="skip" href="#conteudo">{copy.skip}</a>
      <Header onLocale={changeLocale} />
      <main id="conteudo" key={route} tabIndex={-1}>
        {route === "home" ? <Home />
          : route === "apps" ? <Apps />
          : route === "about" ? <About />
          : <DivisionPage division={route} />}
      </main>
      <Footer onCookies={() => setConsentOpen(true)} />
      {consentOpen ? <Consent onDecide={decideConsent} /> : null}
    </SiteContext.Provider>
  )
}
