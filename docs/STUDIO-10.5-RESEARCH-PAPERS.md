# BiTFORGE Studio 10.5 — Research Papers
Route: /resources/research-papers

Extract into the existing Studio 10.4 project root, replacing matching files.

## Experience
- Research index built around a real computed threshold-sensitivity chart rather than simulated telemetry.
- Three searchable conceptual research studies with dedicated static routes, hypotheses, explicit methods, separate laboratory controls, result charts, exact tables, interpretations, and limitations.
- AI reliability: 40 constructed labeled score records; six thresholds and three negative-score shifts. Compute precision, recall, false-positive rate, predicted positives, and a sensitivity sweep.
- Cyber resilience: eight fictional workloads across four domains; seven domain-failure conditions and two workload distributions. Compare baseline and replicated identity/policy dependency availability. This is not a cyberattack simulation or security test.
- Distributed computing: two fixed 12-interval workload traces and four candidate worker counts. Compare completion and peak/final queue against a one-worker baseline; conserve jobs per interval.
- CSV download of each current synthetic experiment, including selected parameters and detailed run records. No data is collected, no external service is called and no database is written.
- Site search and both sitemaps index the static study routes. Original technology concept assets are reused for study artwork. No new packages or previous-page implementation changes.
- These are conceptual, reproducible mathematical demonstrations, not empirical, peer-reviewed research, validated security/AI performance, or predictions of future outcomes.

## Validation
```bash
npm run typecheck
npm run build
npm run dev
# separate terminal
node tools/verify-research-105.mjs http://localhost:3000
```
Open /resources/research-papers and try each study's controls, reset, results table, and CSV export.

Next: Studio 10.6 — Videos.
