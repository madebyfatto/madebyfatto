import type { Division } from "../content"
import CodeTexture from "./CodeTexture"
import LiveTexture from "./LiveTexture"
import { looks } from "./SiteLook"
import WebBackdrop from "./WebBackdrop"

/** `look` is the art direction on screen, used by Fatto Web only. */
export default function AreaTexture({ name, look = 0 }: { name: Division; look?: number }) {
  if (name === "tools") return <CodeTexture />
  if (name === "web") return <WebBackdrop look={looks[look]} />
  if (name === "labs") return <span className="labs-dots" aria-hidden="true" />
  return <LiveTexture name={name} />
}
