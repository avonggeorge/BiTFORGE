# BiTFORGE Studio 10.2 — Case Studies
Route: /resources/case-studies

Extract at the existing project root over Studio 10.1.

## Experience
- Cinematic 2036 engineering validation laboratory concept artwork, not an actual BiTFORGE facility.
- Three fictional design studies: connected campus (education/network infrastructure), scalable application platform (software engineering), and operational recovery (IT operations).
- Four selectable system layers per scenario; each selection explains its role.
- Three input presets and two operating conditions for every scenario (18 visible combinations).
- Baseline vs proposed design comparison with calculated fulfilled and unmet demand, capacity, fulfillment ratios, and transfer completion time for recovery. All assumptions are explicitly displayed.
- Simplified deterministic models, not measured outcomes, real client work or predictions. Campus assumes ideal aggregation of independent links, software assumes unconstrained shared services, and recovery assumes constant parallel throughput and excludes application validation.
- No new dependencies, backend integrations, databases, claims of customer engagements or alterations to previous pages.

## Files
- src/app/(marketing)/resources/case-studies/page.tsx
- src/experiences/resources/cases/CaseExplorer.tsx
- src/experiences/resources/cases/scenarios.ts
- src/experiences/resources/cases/cases.css
- public/resources/cases/validation-lab.webp
- tools/verify-cases-102.mjs
- docs/STUDIO-10.2-CASE-STUDIES.md

## Verification
```bash
npm run typecheck
npm run build
npm run dev
# separate terminal
node tools/verify-cases-102.mjs http://localhost:3000
```

Open http://localhost:3000/resources/case-studies and test the three scenarios, architecture layer controls, demand and operating condition selections.

Next: Studio 10.3 — Documentation.
