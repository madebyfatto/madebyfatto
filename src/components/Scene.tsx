const files = import.meta.glob<string>("../assets/scenes/*.webp", { eager: true, query: "?url", import: "default" })

export type SceneName = "hero" | "alvi" | "zazlo" | "alvinho" | "web" | "tools" | "motion" | "labs" | "sobre"

const sizes: Record<SceneName, [number, number]> = {
  hero: [1400, 1400],
  alvi: [1900, 1000],
  zazlo: [1800, 1100],
  alvinho: [1800, 1100],
  web: [1900, 1150],
  tools: [1500, 1250],
  motion: [1900, 1000],
  labs: [2000, 1000],
  sobre: [1800, 1250],
}

/** Decorative render. Its meaning is always in the text beside it. */
export default function Scene({ name, eager = false }: { name: SceneName; eager?: boolean }) {
  const [width, height] = sizes[name]
  const large = files[`../assets/scenes/${name}.webp`]
  const small = files[`../assets/scenes/${name}-small.webp`]

  return (
    <img
      className={`scene scene-${name}`}
      src={large}
      srcSet={`${small} 900w, ${large} ${width}w`}
      sizes="(max-width: 700px) 100vw, 1200px"
      width={width}
      height={height}
      alt=""
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
    />
  )
}
