/** A sentence that fills in word by word while the page scrolls. */
export default function Statement({ text }: { text: string }) {
  return (
    <p className="statement">
      {text.split(" ").map((word, index, words) => (
        <span key={index} style={{ animationRange: `cover ${24 + (index / words.length) * 130}px cover ${70 + (index / words.length) * 130}px` }}>
          {word}{index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  )
}
