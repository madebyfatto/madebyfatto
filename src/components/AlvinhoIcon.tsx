import { useId } from "react"

/** The app icon of Alvinho: the dot that ends its name, on white, like the two dots of Alvi. */
export default function AlvinhoIcon() {
  const id = useId()
  return (
    <svg viewBox="0 0 1080 1080" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#ffb14a" />
          <stop offset="0.42" stopColor="#ff2f62" />
          <stop offset="0.72" stopColor="#ff5fa2" />
          <stop offset="1" stopColor="#b06bff" />
        </linearGradient>
      </defs>
      <rect width="1080" height="1080" rx="220" fill="#fff" />
      <circle cx="540" cy="540" r="250" fill={`url(#${id})`} />
    </svg>
  )
}
