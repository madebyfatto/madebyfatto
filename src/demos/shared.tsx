import { useEffect, useRef, useState } from "react"
import Icon, { type IconName } from "../components/Icon"
import { useSite } from "../site"
import { demos } from "./copy"

export const useDemo = () => demos[useSite().locale]

export function useMoney() {
  const { locale } = useSite()
  const currency = demos[locale].currency
  return (value: number) => new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(value)
}

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** Moves a group of numbers to their new values. */
export function useTween(target: number[], duration = 650) {
  const [values, setValues] = useState(target)
  const current = useRef(target)
  const key = target.join()

  useEffect(() => {
    const from = current.current
    const start = performance.now()
    const length = reducedMotion() ? 0 : duration
    let frame = requestAnimationFrame(function step(now) {
      const time = length ? Math.min(1, Math.max(0, now - start) / length) : 1
      const eased = 1 - (1 - time) ** 4
      current.current = target.map((value, index) => from[index] + (value - from[index]) * eased)
      setValues(current.current)
      if (time < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [key, duration])

  return values
}

type ChoicesProps = { label: string; options: readonly string[]; value: number | null; onChange: (index: number) => void; icons?: IconName[] }

/** Joined buttons, for a choice between a few short options. */
export default function Choices({ label, options, value, onChange, icons }: ChoicesProps) {
  return (
    <div className="choices" role="group" aria-label={label}>
      {options.map((option, index) => (
        <button key={option} type="button" aria-pressed={value === index} onClick={() => onChange(index)}>
          {icons ? <Icon name={icons[index]} /> : null}{option}
        </button>
      ))}
    </div>
  )
}

/** A menu that is always open: the current row carries a check. */
export function Menu({ label, options, value, onChange }: Omit<ChoicesProps, "icons">) {
  return (
    <div className="menu-list" role="group" aria-label={label}>
      {options.map((option, index) => (
        <button className="row" key={option} type="button" aria-pressed={value === index} onClick={() => onChange(index)}>
          <span>{option}</span><Icon name="check" /><Icon name="right" />
        </button>
      ))}
    </div>
  )
}

type StepperProps = { label: string; text: string; value: number; min: number; max: number; step?: number; onChange: (value: number) => void }

export function Stepper({ label, text, value, min, max, step = 1, onChange }: StepperProps) {
  const { less, more } = useDemo()
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" aria-label={`${less}: ${label}`} disabled={value <= min} onClick={() => onChange(value - step)}><Icon name="minus" /></button>
      <output aria-live="polite">{text}</output>
      <button type="button" aria-label={`${more}: ${label}`} disabled={value >= max} onClick={() => onChange(value + step)}><Icon name="plus" /></button>
    </div>
  )
}
