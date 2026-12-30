import { useState } from "react"
import type { ProductId } from "../content"
import Choices, { useDemo, useMoney, useTween } from "./shared"

const GOAL = 6000
const MONTHLY = 500
const EXPENSE = 1500
const x = (month: number) => 24 + month * 48
const y = (value: number) => 236 - (value / GOAL) * 200

/** Alvi: an expense interrupts a goal, and two ways of adjusting it are compared. */
function GoalDemo() {
  const demo = useDemo()
  const money = useMoney()
  const [choice, setChoice] = useState<number | null>(null)
  const months = choice === 0 ? 15 : 12
  const monthly = choice === 1 ? 750 : MONTHLY
  const [drop, end, perMonth] = useTween([choice === null ? 0 : EXPENSE, months, monthly])

  return (
    <div className="demo demo-goal">
      <div className="demo-figures" aria-live="polite">
        <p><strong>{money(Math.round(perMonth))}</strong><span>{demo.goal.month}</span></p>
        <p><strong>{Math.round(end)}</strong><span>{demo.goal.months}</span></p>
      </div>
      <svg viewBox="0 0 768 268" aria-hidden="true">
        <path className="chart-goal" d={`M24 ${y(GOAL)}H744`} />
        <path className="chart-base" d="M24 236H744" />
        <path className="chart-plan" d={`M${x(0)} ${y(0)}L${x(12)} ${y(GOAL)}`} />
        <path className="chart-line" d={`M${x(0)} ${y(0)}L${x(6)} ${y(3000)}V${y(3000 - drop)}L${x(end)} ${y(GOAL)}`} />
        <circle className="chart-dot" cx={x(end)} cy={y(GOAL)} r="9" />
        <text x="24" y={y(GOAL) - 14}>{demo.goal.name}, {money(GOAL)}</text>
        <text className="chart-expense" x={x(6) + 14} y={y(1500) + 26} style={{ opacity: drop / EXPENSE }}>{demo.goal.expense}, {money(EXPENSE)}</text>
      </svg>
      <div className="demo-controls">
        {choice === null ? (
          <button className="button" type="button" onClick={() => setChoice(0)}>{demo.goal.ask}</button>
        ) : (
          <>
            <Choices label={demo.goal.ask} options={demo.goal.options} value={choice} onChange={setChoice} />
            <button className="demo-reset" type="button" onClick={() => setChoice(null)}>{demo.restart}</button>
          </>
        )}
      </div>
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
      <div className="demo-figures" aria-live="polite">
        <p><strong>{money(Math.round(shown))}</strong><span>{ledger.left}</span></p>
      </div>
      <div className="ledger-bar" aria-hidden="true">
        {ledger.entries.map(([name, value], index) => <i key={name} style={{ width: `${active[index] ? (value / ledger.income) * 100 : 0}%` }} />)}
      </div>
      <div className="ledger-list" role="group" aria-label={ledger.hint}>
        {ledger.entries.map(([name, value], index) => (
          <button key={name} type="button" aria-pressed={active[index]} onClick={() => setActive((list) => list.map((on, item) => (item === index ? !on : on)))}>
            <span>{name}</span><span>{money(value)}</span>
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
      <p className="mission" aria-live="polite"><span key={`${type}-${turn}`}>{missions.list[type][turn % 2]}</span></p>
      <div className="demo-controls">
        <Choices label="Zazlo" options={missions.types} value={type} onChange={(next) => {
          setType(next)
          setTurn((value) => (next === type ? value + 1 : value))
        }} />
      </div>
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
        {Array.from({ length: people }, (_, index) => <circle key={index} cx={at(index)[0]} cy={at(index)[1]} r="20" />)}
      </svg>
      <p className="demo-result" aria-live="polite">{demo.circle.result(people, pairs.length)}</p>
      <div className="demo-controls">
        <button className="button" type="button" onClick={() => setPeople(people < 8 ? people + 1 : 2)}>{people < 8 ? demo.circle.invite : demo.restart}</button>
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
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" /><path d="m7 12.4 3.4 3.4L17 9" /></svg>
            {task}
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
    <div className="tile-demo">
      {id === "alvi" ? (full ? <LedgerDemo /> : <GoalDemo />)
        : id === "zazlo" ? (full ? <CircleDemo /> : <MissionDemo />)
        : <TasksDemo />}
      <p className="demo-note">{note}</p>
    </div>
  )
}
