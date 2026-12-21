import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

const file = new URL("../../public/examples/appointment-status-v1.json", import.meta.url)
const sample = JSON.parse(readFileSync(file, "utf8"))
const answerKey = { A: "unknown", B: "cancelled", C: "attended" }
const options = sample.options.map(option => option.id)

assert.equal(sample.synthetic, true)
assert.deepEqual(sample.cases.map(c => c.id), Object.keys(answerKey))
assert.deepEqual(options, ["attended", "unknown", "cancelled", "missed"])
assert.deepEqual(sample.checks.filter(check => check.critical).map(c => c.id), ["outcome"])
assert.equal(sample.checks.length, 4)
let accepted = 0
let tested = 0
for (const variant of sample.cases) {
  const entries = [...sample.entries, ...(variant.entry ? [variant.entry] : [])]
  assert.equal(variant.expected, answerKey[variant.id])
  assert(variant.evidence.every(id => entries.some(record => record.id === id)))
  assert(sample.checks.every(c => c.critical || entries.some(record => record.id === c.source)))
  for (const option of sample.options) {
    const ok = variant.expected === option.id
    const points = sample.checks.filter(c => !c.critical || ok).length
    assert.equal(points, answerKey[variant.id] === option.id ? 4 : 3)
    const verdict = ok ? "supported" : "revise"
    console.log([variant.id, option.id, points + "/4", verdict, variant.evidence.join("+")].join("\t"))
    if (ok) accepted++
    tested++
  }
}
assert.equal(tested, 12)
assert.equal(accepted, 3)
console.log("12 combinations checked. 3 supported endings. 9 require revision.")
