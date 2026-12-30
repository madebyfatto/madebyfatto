import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { locales, type Locale } from "../content"
import { navRoutes, routeLabel } from "../router"
import { useSite } from "../site"
import Logo from "./Logo"
import RouteLink from "./RouteLink"

export default function Header({ onLocale }: { onLocale: (locale: Locale) => void }) {
  const { copy, locale, route } = useSite()
  const [menuOpen, setMenuOpen] = useState(false)
  const [languageOpen, setLanguageOpen] = useState(false)
  // The backgrounds go from edge to edge, under the header: it takes their tone while they are there.
  const [over, setOver] = useState(false)
  const [top, setTop] = useState(true)
  const language = useRef<HTMLDivElement>(null)
  const languageButton = useRef<HTMLButtonElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setMenuOpen(false)
    setLanguageOpen(false)
  }, [route])

  useLayoutEffect(() => {
    const check = () => {
      const area = document.querySelector("[data-tone]")
      setTop(window.scrollY < 6)
      setOver(!!area && area.getBoundingClientRect().bottom > 30)
    }
    check()
    window.addEventListener("scroll", check, { passive: true })
    window.addEventListener("resize", check)
    return () => {
      window.removeEventListener("scroll", check)
      window.removeEventListener("resize", check)
    }
  }, [route])

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", menuOpen)
    return () => document.documentElement.classList.remove("menu-open")
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen && !languageOpen) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      if (languageOpen) languageButton.current?.focus()
      else menuButton.current?.focus()
      setLanguageOpen(false)
      setMenuOpen(false)
    }
    const onPointer = (event: PointerEvent) => {
      if (!language.current?.contains(event.target as Node)) setLanguageOpen(false)
    }
    // The full-screen menu only exists on small screens.
    const wide = window.matchMedia("(min-width: 861px)")
    const onWide = () => setMenuOpen(false)

    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onPointer)
    wide.addEventListener("change", onWide)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onPointer)
      wide.removeEventListener("change", onWide)
    }
  }, [menuOpen, languageOpen])

  const links = navRoutes.map((item) => (
    <RouteLink key={item} to={item} onClick={() => setMenuOpen(false)}>
      {routeLabel(item, copy.aboutLabel, copy.homeLabel)}
    </RouteLink>
  ))
  const languageOptions = locales.map((item) => (
    <button
      key={item.id}
      type="button"
      lang={item.id}
      aria-pressed={locale === item.id}
      onClick={() => {
        onLocale(item.id)
        setLanguageOpen(false)
        setMenuOpen(false)
      }}
    >
      {item.name}
    </button>
  ))

  return (
    <header className={`header ${over ? "is-over" : ""} ${top ? "is-top" : ""}`}>
      <div className="header-inner">
        <RouteLink className="logo" to="home" aria-label={copy.home} onClick={() => setMenuOpen(false)}>
          <Logo />
        </RouteLink>

        <nav className="nav" aria-label={copy.nav}>{links}</nav>

        <div className="language" ref={language}>
          <button
            ref={languageButton}
            className="language-button"
            type="button"
            aria-expanded={languageOpen}
            aria-controls="language-options"
            aria-label={`${copy.language}: ${locales.find((item) => item.id === locale)?.name}`}
            onClick={() => setLanguageOpen((open) => !open)}
          >
            {locales.find((item) => item.id === locale)?.short}
            <svg aria-hidden="true" viewBox="0 0 10 6"><path d="m1 1 4 4 4-4" /></svg>
          </button>
          <div id="language-options" className={`language-options ${languageOpen ? "is-open" : ""}`} inert={!languageOpen}>
            {languageOptions}
          </div>
        </div>

        <button
          ref={menuButton}
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="menu"
          aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="menu" className={`menu ${menuOpen ? "is-open" : ""}`} inert={!menuOpen}>
        <nav aria-label={copy.nav}>{links}</nav>
        <div className="menu-languages">{languageOptions}</div>
      </div>
    </header>
  )
}
