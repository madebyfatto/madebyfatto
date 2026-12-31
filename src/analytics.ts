export type AnalyticsConsent = "granted" | "denied"
type Gtag = (...args: unknown[]) => void

const GA_MEASUREMENT_ID = "G-YB5ZBL0Z02"
const CONSENT_STORAGE_KEY = "fatto-analytics-consent"

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: Gtag
    [key: `ga-disable-${string}`]: boolean | undefined
  }
}

let googleAnalyticsInitialized = false
let analyticsEnabled = false

function isBrowser() {
  return typeof window !== "undefined" && typeof document !== "undefined"
}

export function getStoredConsent(): AnalyticsConsent | null {
  if (!isBrowser()) return null

  try {
    const consent = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    return consent === "granted" || consent === "denied" ? consent : null
  } catch {
    return null
  }
}

export function saveConsent(consent: AnalyticsConsent) {
  if (!isBrowser()) return

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, consent)
  } catch {
    // The page remains fully usable when browser storage is unavailable.
  }
}

function hasConfiguredGoogleAnalyticsId() {
  return /^G-[A-Z0-9]+$/i.test(GA_MEASUREMENT_ID)
}

function getGtag(): Gtag {
  window.dataLayer = window.dataLayer || []
  window.gtag = window.gtag || function gtag(..._args: unknown[]) {
    window.dataLayer?.push(arguments)
  }
  return window.gtag
}

function appendScript(id: string, source: string) {
  if (document.getElementById(id)) return

  const script = document.createElement("script")
  script.id = id
  script.async = true
  script.src = source
  document.head.appendChild(script)
}

function appendGoogleAnalyticsScript() {
  const source = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  const scriptAlreadyExists = Array.from(document.scripts).some((script) => script.src === source)

  if (!scriptAlreadyExists) appendScript("fatto-google-analytics", source)
}

/** Google Analytics leaves its cookies behind when consent is withdrawn. */
function deleteAnalyticsCookies() {
  const host = window.location.hostname
  const domains = ["", ...host.split(".").map((_, index, parts) => `; domain=.${parts.slice(index).join(".")}`)]

  document.cookie.split("; ").map((cookie) => cookie.split("=")[0]).filter((name) => /^_ga(_|$)/.test(name)).forEach((name) => {
    domains.forEach((domain) => {
      document.cookie = `${name}=; max-age=0; path=/${domain}`
    })
  })
}

export function trackPageView() {
  if (!isBrowser() || !analyticsEnabled || !hasConfiguredGoogleAnalyticsId()) return
  window.gtag?.("event", "page_view", {
    page_title: document.title,
    page_location: window.location.href,
    page_path: `${window.location.pathname}${window.location.search}`,
  })
}

export function applyAnalyticsConsent(consent: AnalyticsConsent) {
  if (!isBrowser()) return

  if (consent === "granted") {
    if (hasConfiguredGoogleAnalyticsId()) {
      const wasAnalyticsEnabled = analyticsEnabled
      analyticsEnabled = true
      window[`ga-disable-${GA_MEASUREMENT_ID}`] = false
      const gtag = getGtag()

      gtag("consent", "update", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "granted",
      })

      if (!googleAnalyticsInitialized) {
        appendGoogleAnalyticsScript()
        gtag("js", new Date())
        gtag("config", GA_MEASUREMENT_ID, { send_page_view: false })
        googleAnalyticsInitialized = true
      }

      if (!wasAnalyticsEnabled) {
        trackPageView()
      }
    }

    return
  }

  analyticsEnabled = false

  if (hasConfiguredGoogleAnalyticsId()) {
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = true
    window.gtag?.("consent", "update", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    })
  }
  deleteAnalyticsCookies()
}

export function trackAnalyticsEvent(eventName: "click_alvi" | "navigation_products" | "navigation_vision") {
  if (!isBrowser() || !analyticsEnabled || !googleAnalyticsInitialized || !hasConfiguredGoogleAnalyticsId()) return
  window.gtag?.("event", eventName)
}
