import { useState } from "react"
import zazloIcon from "../assets/zazlo-icon.webp"
import type { ProductId } from "../content"
import Icon from "../components/Icon"
import Choices, { Menu, Stepper, useDemo, useMoney, useTween } from "./shared"

const GOAL = 6000
const MONTHLY = 500
const x = (month: number) => 20 + month * 30
const y = (value: number) => 196 - (value / GOAL) * 150

/** Alvi: an expense interrupts a goal, and two ways of adjusting it are compared. */
function GoalDemo() {
  const demo = useDemo()
  const money = useMoney()
  const [expense, setExpense] = useState(1500)
  const [choice, setChoice] = useState(0)
  const months = choice === 0 ? 12 + expense / MONTHLY : 12
  const monthly = choice === 1 ? MONTHLY + expense / 6 : MONTHLY
  const [drop, end, perMonth] = useTween([expense, months, monthly])

  return (
    <div className="demo demo-goal">
      <div className="demo-head">
        <p className="panel-title">{demo.goal.name}, {money(GOAL)}</p>
        <div className="demo-figures" aria-live="polite">
          <p><strong>{money(Math.round(perMonth))}</strong> {demo.goal.month}</p>
          <p><strong>{Math.round(end)}</strong> {demo.goal.months}</p>
        </div>
      </div>
      <svg viewBox="0 0 580 212" aria-hidden="true">
        <defs><linearGradient id="goal-fill" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#ff1646" stopOpacity="0.16" /><stop offset="1" stopColor="#ff1646" stopOpacity="0" /></linearGradient></defs>
        <path className="chart-grid" d={`M20 ${y(0)}H560M20 ${y(2000)}H560M20 ${y(4000)}H560M20 ${y(GOAL)}H560`} />
        <path className="chart-fill" d={`M${x(0)} ${y(0)}L${x(6)} ${y(3000)}V${y(3000 - drop)}L${x(end)} ${y(GOAL)}V${y(0)}Z`} />
        <path className="chart-plan" d={`M${x(0)} ${y(0)}L${x(12)} ${y(GOAL)}`} />
        <path className="chart-line" d={`M${x(0)} ${y(0)}L${x(6)} ${y(3000)}V${y(3000 - drop)}L${x(end)} ${y(GOAL)}`} />
        <circle className="chart-dot" cx={x(end)} cy={y(GOAL)} r="6" />
      </svg>
      <div className="setting">
        <span>{demo.goal.expense}</span>
        <Stepper label={demo.goal.expense} text={money(expense)} value={expense} min={0} max={3000} step={500} onChange={setExpense} />
      </div>
      <Choices label={demo.goal.name} options={demo.goal.options} value={choice} onChange={setChoice} />
    </div>
  )
}

/** Zazlo: one mission for each kind of experience. */
function MissionDemo() {
  const { missions } = useDemo()
  const [type, setType] = useState(0)
  const [turn, setTurn] = useState(0)

  return (
    <div className="demo demo-mission">
      <div className={`cards cards-${type}`}>
        <i aria-hidden="true" />
        <i aria-hidden="true" />
        <p className="mission" aria-live="polite" key={`${type}-${turn}`}>
          <small>{missions.types[type]}</small>
          <span>{missions.list[type][turn % 2]}</span>
        </p>
      </div>
      <Menu label="Zazlo" options={missions.types} value={type} onChange={(next) => {
        setType(next)
        setTurn((value) => (next === type ? value + 1 : value))
      }} />
    </div>
  )
}

/** Zazlo: a hand of cards, one for each kind of experience. Each one turns over to show a mission. */
function HandDemo() {
  const { missions, hand } = useDemo()
  const [open, setOpen] = useState<number | null>(1)
  // Each time a card opens, it brings another mission.
  const [turns, setTurns] = useState([0, 0, 0])

  const turn = (index: number) => {
    if (open !== index) setTurns((list) => list.map((count, item) => (item === index ? count + 1 : count)))
    setOpen(open === index ? null : index)
  }

  return (
    <div className="demo demo-hand">
      <div className="hand">
        {missions.types.map((type, index) => (
          <button key={type} type="button" className={`hand-card hand-${index}`} aria-pressed={open === index} onClick={() => turn(index)}>
            <span className="hand-side" key={String(open === index)}>
              <small>{type}</small>
              {open === index ? <strong>{missions.list[index][turns[index] % 2]}</strong> : <img src={zazloIcon} alt="" width="240" height="240" />}
            </span>
          </button>
        ))}
      </div>
      <p className="demo-hint">{hand}</p>
    </div>
  )
}

/** Alvinho: finished tasks move an allowance goal forward. */
function TasksDemo() {
  const { tasks } = useDemo()
  const money = useMoney()
  const [done, setDone] = useState([true, false, false, false])
  const count = done.filter(Boolean).length
  const [progress] = useTween([count / 4])

  return (
    <div className="demo demo-tasks">
      <div className="tasks-goal" aria-live="polite">
        <svg viewBox="0 0 220 220" aria-hidden="true">
          <circle cx="110" cy="110" r="98" />
          <circle className="tasks-progress" cx="110" cy="110" r="98" pathLength="1" strokeDasharray={`${progress} 2`} style={{ opacity: progress > 0.01 ? 1 : 0 }} />
        </svg>
        <p><strong>{money(count * tasks.reward)}</strong><span>{count === 4 ? tasks.done : `${tasks.goal}: ${money(4 * tasks.reward)}`}</span></p>
      </div>
      <div className="tasks-list" role="group" aria-label={tasks.goal}>
        {tasks.list.map((task, index) => (
          <button key={task} type="button" aria-pressed={done[index]} onClick={() => setDone((list) => list.map((on, item) => (item === index ? !on : on)))}>
            <span>{task}</span><Icon name="check" />
          </button>
        ))}
      </div>
    </div>
  )
}

/** The Home and the Apps page show different moments of each product. */
export default function ProductDemo({ id, full }: { id: ProductId; full: boolean }) {
  const { note } = useDemo()
  return (
    <div className="stage tile-demo">
      <div className="panel">
        {id === "alvi" ? <GoalDemo />
          : id === "zazlo" ? (full ? <HandDemo /> : <MissionDemo />)
          : <TasksDemo />}
      </div>
      <p className="demo-note">{note}</p>
    </div>
  )
}
