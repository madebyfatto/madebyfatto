import { useState } from "react"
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

/** Alvi: what is left of the month as entries are switched on and off. */
function LedgerDemo() {
  const { ledger } = useDemo()
  const money = useMoney()
  const [active, setActive] = useState([true, true, true, false])
  const left = ledger.income - ledger.entries.reduce((sum, [, value], index) => sum + (active[index] ? value : 0), 0)
  const [shown] = useTween([left])

  return (
    <div className="demo demo-ledger">
      <div className="demo-head">
        <p className="panel-title">{ledger.left}</p>
        <div className="demo-figures" aria-live="polite"><p><strong>{money(Math.round(shown))}</strong></p></div>
      </div>
      <div className="ledger-bar" aria-hidden="true">
        {ledger.entries.map(([name, value], index) => <i key={name} style={{ width: `${active[index] ? (value / ledger.income) * 100 : 0}%` }} />)}
      </div>
      <div className="ledger-list" role="group" aria-label={ledger.hint}>
        {ledger.entries.map(([name, value], index) => (
          <button key={name} type="button" aria-pressed={active[index]} onClick={() => setActive((list) => list.map((on, item) => (item === index ? !on : on)))}>
            <span>{name}</span><span>{money(value)}</span><Icon name="check" />
          </button>
        ))}
      </div>
      <p className="demo-hint">{ledger.hint}</p>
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

/** Zazlo: every new guest adds a possible encounter with everyone already there. */
function CircleDemo() {
  const demo = useDemo()
  const [people, setPeople] = useState(3)
  const points = Array.from({ length: people }, (_, index) => {
    const angle = (index / people) * Math.PI * 2 - Math.PI / 2
    return [200 + Math.cos(angle) * 158, 200 + Math.sin(angle) * 158]
  }).flat()
  // New guests enter from the center of the circle.
  const shown = useTween([...points, ...Array.from({ length: 16 - points.length }, () => 200)])
  const at = (index: number) => [shown[index * 2], shown[index * 2 + 1]]
  const pairs = Array.from({ length: people }, (_, a) => Array.from({ length: a }, (_, b) => [a, b])).flat()

  return (
    <div className="demo demo-circle">
      <svg viewBox="0 0 400 400" aria-hidden="true">
        {pairs.map(([a, b]) => <line key={`${a}-${b}`} x1={at(a)[0]} y1={at(a)[1]} x2={at(b)[0]} y2={at(b)[1]} />)}
        {Array.from({ length: people }, (_, index) => <circle key={index} cx={at(index)[0]} cy={at(index)[1]} r="19" />)}
      </svg>
      <p className="demo-result" aria-live="polite">{demo.circle.result(people, pairs.length)}</p>
      <div className="setting">
        <span>{demo.circle.invite}</span>
        <Stepper label={demo.circle.invite} text={String(people)} value={people} min={2} max={8} onChange={setPeople} />
      </div>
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
        {id === "alvi" ? (full ? <LedgerDemo /> : <GoalDemo />)
          : id === "zazlo" ? (full ? <CircleDemo /> : <MissionDemo />)
          : <TasksDemo />}
      </div>
      <p className="demo-note">{note}</p>
    </div>
  )
}
