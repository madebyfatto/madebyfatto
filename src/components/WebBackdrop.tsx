import { looks, type Look } from "./SiteLook"

const letters = ["Aa Gg Qq Rr & Ss ? Kk", "f a t t o , Ee Çç Yy", "Ww ã Bb ! Zz Jj ê Oo"]

/** The Fatto Web background follows the art direction on screen. */
export default function WebBackdrop({ look }: { look: Look }) {
  return (
    <span className="backdrop" aria-hidden="true">
      {looks.map((item) => (
        <span key={item} className={`backdrop-${item} ${item === look ? "is-on" : ""}`}>
          {item === "editorial" ? letters.map((line) => <span key={line}>{line} {line} {line}</span>) : null}
        </span>
      ))}
    </span>
  )
}
