"use client"

import { useState } from "react"
import data from "@/public/examples/appointment-status-v1.json"
import styles from "./review.module.css"

export default function Exercise() {
  const [index, setIndex] = useState(0)
  const [picks, setPicks] = useState<Record<string, string>>({})
  const record = data.cases[index]
  const entries = [...data.entries, ...(record.entry ? [record.entry] : [])]
  const choice = data.options.find(option => option.id === picks[record.id])
  const supported = choice?.id === record.expected
  const points = data.checks.filter(check => !check.critical || supported).length
  const count = data.cases.filter(c => picks[c.id] === c.expected).length

  function reset() {
    setIndex(0)
    setPicks({})
  }

  return (
    <section className={styles.exercise} aria-labelledby="review-start" id="try-it">
      <div className="shell">
        <div className={styles.bar}>
          <div>
            <p className={styles.tag}>Interactive exercise</p>
            <h2 id="review-start" tabIndex={-1}>Did the visit happen?</h2>
          </div>
          <div className={styles.progress}>
            <span aria-live="polite">{count} of 3 solved</span>
            <button type="button" onClick={reset}>Start over</button>
          </div>
        </div>
        <p className={styles.intro}>Pick the best ending for each record. The referral and booking stay the same. Only the last piece of evidence changes.</p>
        <div className={styles.tabs} role="group" aria-label="Choose a record">
          {data.cases.map((item, position) => (
            <button type="button" key={item.id} aria-pressed={index === position} onClick={() => setIndex(position)}>
              <span>{item.id}</span>{item.label}
              {picks[item.id] === item.expected && <span className={styles.solved} aria-label="solved">✓</span>}
            </button>
          ))}
        </div>
        <div className={styles.desk}>
          <section className={styles.chart} aria-label="Fictional chart">
            <div className={styles.record}>
              <h3>Record {record.id}</h3>
              <span>Through June 14</span>
            </div>
            <ol>
              {entries.map(entry => (
                <li key={entry.id}>
                  <div className={styles.date}>{entry.date}</div>
                  <div>
                    <div className={styles.source}><strong>{entry.source}</strong><span>{entry.id}</span></div>
                    <p>{entry.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            {record.entry === null && <p className={styles.end}>End of record · No later entry supplied</p>}
          </section>
          <section className={styles.draft} aria-label="Summary to check">
            <h3>Draft handoff</h3>
            <p className={styles.lead}>{data.sharedSummary}</p>
            <fieldset>
              <legend>Choose the final sentence</legend>
              {data.options.map(option => (
                <label key={option.id} className={choice?.id === option.id ? styles.chosen : undefined}>
                  <input type="radio" name="visit-ending" checked={choice?.id === option.id}
                         onChange={() => setPicks(previous => ({ ...previous, [record.id]: option.id }))} />
                  <span>{option.text}</span>
                </label>
              ))}
            </fieldset>
          </section>
        </div>
        <div aria-live="polite" aria-atomic="true">
          {choice && (
            <div className={styles.feedback} data-supported={supported}>
              <div className={styles.result}>
                <b>{points} / {data.checks.length}</b>
                <strong>{supported ? "Supported" : "Revise the status"}</strong>
                <span>Evidence · {record.evidence.join(" + ")}</span>
              </div>
              <div className={styles.explain}>
                <p>{record.rationale}</p>
                <p><strong>Suggested handoff</strong> {record.correction}</p>
                <ul className={styles.checks}>
                  {data.checks.map(check => (
                    <li key={check.id}><span aria-hidden="true">{!check.critical || supported ? "✓" : "×"}</span> {check.label}
                      {check.critical && !supported && " needs review"}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
        <div className={styles.below}>
          <span>{count === data.cases.length ? "All three records solved." : "Synthetic records · No patient information or data entry"}</span>
          {choice && (count === data.cases.length
            ? <a href="#score">Read the scoring method ↓</a>
            : <button type="button" onClick={() => {
                const next = !supported ? index : data.cases.map((_, j) => (index + j + 1) % data.cases.length)
                  .find(j => picks[data.cases[j].id] !== data.cases[j].expected)
                if (next !== undefined) {
                  setIndex(next)
                  document.getElementById("review-start")?.focus({ preventScroll: true })
                  document.getElementById("review-start")?.scrollIntoView({ block: "start", behavior: "instant" })
                }
              }}>{supported ? "Next unsolved record →" : "Review the evidence ↑"}</button>)}
        </div>
      </div>
    </section>
  )
}
