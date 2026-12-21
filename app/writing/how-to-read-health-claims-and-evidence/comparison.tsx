"use client"

import { useId, useState } from "react"
import styles from "./comparison.module.css"

const choices = [2, 20, 200] as const
const columns = 50
const rows = 20
const size = columns * rows

function Group({ name, count }: { name: string; count: number }) {
  const rowId = useId()
  return (
    <div className={styles.group}>
      <div className={styles.groupTitle}><span>Group {name}</span><span>{count / 10}%</span></div>
      <strong>{count} in 1,000</strong>
      <svg viewBox="0 0 500 200" aria-hidden="true" focusable="false">
        <defs>
          <g id={rowId} fill="#b2bfc1">
            {Array.from({ length: columns }, (_, i) => <circle key={i} cx={5 + i * 10} cy="5" r="2.85" />)}
          </g>
        </defs>
        {Array.from({ length: rows }, (_, i) => <use key={i} href={`#${rowId}`} y={i * 10} />)}
        <g fill="#903918">
          {Array.from({ length: count }, (_, i) => (
            <circle key={i} cx={5 + (i % columns) * 10} cy={5 + Math.floor(i / columns) * 10} r="4.5" />
          ))}
        </g>
      </svg>
      <span className={styles.without}>{size - count} without the outcome</span>
    </div>
  )
}

export default function Comparison() {
  const [first, setFirst] = useState<number>(20)
  const second = first / 2
  const gap = first - second
  const points = (gap * 100) / size
  return (
    <section id="half-the-risk" aria-labelledby="half-title" className={styles.demo}>
      <div className={styles.eyebrow}>A one-year comparison</div>
      <h3 id="half-title">Half of what?</h3>
      <p>Group B has a 50% lower risk. Pick a starting count for group A to see the difference.</p>
      <fieldset className={styles.picker}>
        <legend>How many in group A had the outcome per 1,000?</legend>
        <div className={styles.choices}>
          {choices.map(value => (
            <label key={value}>
              <input type="radio" name="group-a" value={value} checked={value === first} onChange={() => setFirst(value)} />
              {value}
            </label>
          ))}
        </div>
      </fieldset>
      <div role="status" aria-atomic="true" className={styles.answer}>
        <strong>{gap} fewer per 1,000 over one year</strong>
        <span>From {first / 10}% to {second / 10}%, a drop of {points} percentage {points === 1 ? "point" : "points"}.</span>
        <span>{first} − {second} = {gap}. Divide the gap by the starting count and you get {gap} ÷ {first} = 50%.</span>
      </div>
      <div className={styles.key}>
        <span>Each dot is one person.</span>
        <span><i />Had the outcome</span>
        <span><i />Did not</span>
      </div>
      <div className={styles.groups}>
        <Group name="A" count={first} />
        <Group name="B" count={second} />
      </div>
      <a className={styles.download} href="/media/health-evidence/half-of-what.pdf">See all three examples on one page (PDF)</a>
      <p className={styles.note}>Fictional examples created with AI assistance. The comparison follows{" "}
        <a href="https://www.nice.org.uk/guidance/NG197/chapter/recommendations">NICE guidance on communicating risk</a>, section 1.4.
      </p>
    </section>
  )
}
