import { email, instagramUrl } from "../contact"
import { navRoutes, routeLabel } from "../router"
import { useSite } from "../site"
import Logo from "./Logo"
import RouteLink from "./RouteLink"

export default function Footer({ onCookies }: { onCookies: () => void }) {
  const { copy } = useSite()

  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-line">{copy.footer}</p>
        <nav aria-label="Fatto">
          {navRoutes.map((item) => (
            <RouteLink key={item} to={item}>{routeLabel(item, copy.aboutLabel)}</RouteLink>
          ))}
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
          {email ? <a href={`mailto:${email}`}>{email}</a> : null}
        </nav>
        <div className="footer-legal">
          <p>© 2026 Fatto Tecnologia Ltda.</p>
          <button type="button" onClick={onCookies}>{copy.consent.settings}</button>
        </div>
      </div>
      <Logo className="footer-logo" />
    </footer>
  )
}
