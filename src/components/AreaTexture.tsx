import type { Division } from "../content"
import CodeTexture from "./CodeTexture"
import LiveTexture from "./LiveTexture"

export default function AreaTexture({ name }: { name: Exclude<Division, "web"> }) {
  return name === "tools" ? <CodeTexture /> : <LiveTexture name={name} />
}
