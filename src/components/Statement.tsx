/** A sentence that fills in word by word while the page scrolls. */
export default function Statement({ text }: { text: string }) {
  return (
    <p className="statement">
      {text.split(" ").map((word, index, words) => (
        <span key={index} style={{ animationRange: `cover ${22 + (index / words.length) * 26}% cover ${30 + (index / words.length) * 26}%` }}>
          {word}{index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  )
}
