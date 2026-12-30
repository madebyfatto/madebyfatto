/** Titles end in the Fatto dot: the final period takes the brand color. */
export default function Headline({ text }: { text: string }) {
  if (!text.endsWith(".")) return <>{text}</>
  return (
    <>
      {text.slice(0, -1)}
      <span className="dot">.</span>
    </>
  )
}
