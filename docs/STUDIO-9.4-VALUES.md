# BiTFORGE Studio 9.4 — Our Values

Route: /company/values

Apply over Studio 9.3 by extracting the ZIP at the project root. Only the new route and its supporting files are included. No dependencies, configuration, environment files or prior pages are replaced.

## Experience
- Editorial hero with original conceptual craftsmanship artwork.
- Six proposed values: Precision, Integrity, Innovation, Resilience, Collaboration, Continuous improvement.
- Interactive value explorer: each selection changes the statement, practical behavior, illustrative situation and reasoned response.
- 2036 culture section links to AI, cybersecurity and learning.
- Keyboard-operable controls, pressed states, live updates and reduced-motion support.
- Proposed corporate values and hypothetical scenarios for review; not a record of BiTFORGE projects, policies, or actual employees.

## Files
- src/app/(marketing)/company/values/page.tsx
- src/experiences/company/values/ValuesExplorer.tsx
- src/experiences/company/values/values.ts
- src/experiences/company/values/values.css
- public/company/values.webp
- tools/verify-values-94.mjs
- docs/STUDIO-9.4-VALUES.md

## Local validation
```bash
npm run typecheck
npm run build
npm run dev
# Separate terminal
node tools/verify-values-94.mjs http://localhost:3000
```

Open http://localhost:3000/company/values and select each principle across desktop and mobile. Verify the selected button, example, response and page navigation.

Next: Studio 9.5 — Leadership.
