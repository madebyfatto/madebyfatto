import { useState } from "react"
import { getStoredConsent } from "../analytics"
import { useSite } from "../site"

export default function Consent({ onDecide }: { onDecide: (analytics: boolean) => void }) {
  const { consent } = useSite().copy
  const [customizing, setCustomizing] = useState(false)
  const [analytics, setAnalytics] = useState(() => getStoredConsent() === "granted")

  return (
    <section className="consent" role="dialog" aria-label={consent.dialog}>
      <p>{customizing ? consent.preferencesIntro : consent.message}</p>
      {customizing ? (
        <>
          <div className="consent-option">
            <div>
              <strong>{consent.requiredTitle}</strong>
              <small>{consent.requiredDescription}</small>
            </div>
            <button className="switch" type="button" role="switch" aria-checked="true" aria-label={consent.requiredTitle} disabled />
          </div>
          <div className="consent-option">
            <div>
              <strong>{consent.analyticsTitle}</strong>
              <small>{consent.analyticsDescription}</small>
            </div>
            <button
              className="switch"
              type="button"
              role="switch"
              aria-checked={analytics}
              aria-label={consent.analyticsTitle}
              onClick={() => setAnalytics((value) => !value)}
            />
          </div>
          <div className="consent-actions">
            <button type="button" onClick={() => setCustomizing(false)}>{consent.back}</button>
            <button type="button" onClick={() => onDecide(analytics)}>{consent.save}</button>
          </div>
        </>
      ) : (
        <div className="consent-actions">
          <button type="button" onClick={() => onDecide(false)}>{consent.reject}</button>
          <button type="button" onClick={() => onDecide(true)}>{consent.accept}</button>
          <button className="consent-customize" type="button" onClick={() => setCustomizing(true)}>{consent.customize}</button>
        </div>
      )}
    </section>
  )
}
