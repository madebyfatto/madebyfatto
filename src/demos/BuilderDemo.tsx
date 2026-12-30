import { useState, type CSSProperties } from "react"
import Icon from "../components/Icon"
import { useSite } from "../site"
import Choices, { Menu, Stepper, useDemo } from "./shared"

const colors = ["#ee2a62", "#7457ea", "#ee6a26", "#2f76e6"]
const bars = [34, 52, 44, 68, 60, 86, 100]

/** The hero sentence, made literal: a small piece of interface that visitors build themselves. */
export default function BuilderDemo() {
  const { copy } = useSite()
  const { builder } = useDemo()
  const [piece, setPiece] = useState(0)
  const [color, setColor] = useState(0)
  const [corners, setCorners] = useState(20)
  const [theme, setTheme] = useState(0)
  const style = { "--accent": colors[color], "--corner": `${corners}px` } as CSSProperties

  return (
    <div className="builder" role="group" aria-label={builder.label} style={style}>
      <div className="panel builder-menu">
        <p className="panel-title">{builder.piece}</p>
        <Menu label={builder.piece} options={builder.pieces} value={piece} onChange={setPiece} />
      </div>

      <div className={`piece piece-${theme ? "dark" : "light"}`} aria-hidden="true">
        <p className="piece-title">{copy.footer}</p>
        <div className="piece-body" key={piece}>
          {piece === 0 ? (
            <div className="piece-chart">{bars.map((height, index) => <i key={index} style={{ height: `${height}%`, animationDelay: `${index * 45}ms` }} />)}</div>
          ) : piece === 1 ? (
            <div className="piece-list">{copy.pages.about.items.map((item, index) => <p key={item.title} className={index < 2 ? "is-done" : ""}><Icon name="check" />{item.title}</p>)}</div>
          ) : (
            <div className="piece-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" /><circle cx="60" cy="60" r="50" pathLength="100" strokeDasharray="72 100" /></svg><strong>72%</strong></div>
          )}
        </div>
        <span className="piece-button">{builder.save}</span>
      </div>

      <div className="builder-side">
        <div className="panel builder-settings">
          <div className="setting">
            <span>{builder.color}</span>
            <div className="swatches" role="group" aria-label={builder.color}>
              {colors.map((value, index) => (
                <button key={value} type="button" aria-label={builder.colors[index]} aria-pressed={color === index} style={{ "--swatch": value } as CSSProperties} onClick={() => setColor(index)} />
              ))}
            </div>
          </div>
          <div className="setting">
            <span>{builder.corners}</span>
            <Stepper label={builder.corners} text={String(corners)} value={corners} min={0} max={32} step={4} onChange={setCorners} />
          </div>
          <div className="setting">
            <span>{builder.theme}</span>
            <Choices label={builder.theme} options={builder.themes} value={theme} onChange={setTheme} />
          </div>
        </div>
        <pre className="panel builder-code" aria-hidden="true">
          <span>.fatto {"{"}</span>
          <span>  color: <b>{colors[color]}</b>;</span>
          <span>  border-radius: <b>{corners}px</b>;</span>
          <span>  color-scheme: <b>{theme ? "dark" : "light"}</b>;</span>
          <span>{"}"}</span>
        </pre>
      </div>
    </div>
  )
}
