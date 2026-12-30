import type { Division } from "../content"
import CodeTexture from "./CodeTexture"
import LiveTexture from "./LiveTexture"

/** `look` is the art direction on screen, used by Fatto Web only. */
export default function AreaTexture({ name, look }: { name: Division; look?: number }) {
  return name === "tools" ? <CodeTexture /> : <LiveTexture name={name} look={look} />
}
