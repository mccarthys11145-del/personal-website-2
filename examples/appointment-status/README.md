# Booked or attended?

[Try the exercise](https://www.stephenmccarthypa.com/writing/booked-or-attended) · [Version 1.0.0 fixture](../../public/examples/appointment-status-v1.json)

Three fictional records share a referral and a booking. They differ in the evidence available for the same visit. A candidate combines the shared summary with one of four endings. The task is to select the ending a reader could defend at the cutoff.

Run `node examples/appointment-status/check.mjs` from the repository root with Node 20 or later. No package installation, credentials, model calls or network connection are required. The script checks all twelve combinations against an explicit answer key, resolves the source IDs and prints a tab-separated score table.

For an independent review, give a reader only the task, the two common entries, the chosen case’s extra entry if present, and the candidate sentences. Keep the expected answers and explanations separate. Ask what event each dated entry proves. Save disagreements before checking the key. Do not send identifiable records.

The three shared facts are deliberately fixed. An unsupported status earns 3/4 and still requires revision. The counts describe a constructed teaching set, with no measured performance for a model or an organization. The exercise is separate from PsychWorkflowBench and TrainWreck Bench.

Published by Stephen McCarthy with AI assistance. The reference example covers text evidence only. An actual workflow must account for local status codes, late documentation and conflicting evidence.
