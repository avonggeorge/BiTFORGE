# BiTFORGE Studio 4.8 — Digital Transformation

This patch builds on Studio 4.7. It replaces the existing template at `src/app/(marketing)/services/digital-transformation/page.tsx` and adds the six files listed below. Back up any local edits to that page before extracting. No new packages, database migrations or credentials are required.

## Install

Stop the development server. Place the ZIP next to `package.json` and run these commands from your project root.

```bash
unzip -o bitforge-studio-4.8-digital-transformation-patch.zip
npm run typecheck && npm run build && npm run dev
```

Open [Digital Transformation](http://localhost:3000/services/digital-transformation). Use the port printed by Next.js if it differs. Hover over the cube or tap it to replay the light trails. The page respects reduced motion preferences.

## Try the rollout planner

Select **Plan a rollout**. Each example starts with a 50% digital share. Numbers are illustrative and can be replaced with observations from a pilot.

| Example | Cases per week | Current minutes per case | Digital minutes per case | Current staff hours | Planned staff hours |
| --- | ---: | ---: | ---: | ---: | ---: |
| Student admissions | 120 | 15 | 5 | 30 | 20 |
| Purchase requests | 80 | 18 | 9 | 24 | 18 |
| IT support | 200 | 9 | 3 | 30 | 20 |

1. Start with student admissions. Move the slider from 0% to 25%, 50% and 100%. The estimate should change from no difference to 5, 10 and 20 hours saved per week.
2. At 50%, change the digital time to 20 minutes. The estimate should show 5 hours added and suggest a pilot review.
3. Switch to IT support and back. The planner keeps edits for each process separately in memory. **Reset all** restores all three examples. Reloading also clears the edits.

The planner accepts 1–100,000 cases per week and 1–1,440 minutes per case, in whole numbers. The digital share moves in 5 percentage point increments. Weekly volume represents an average, so a small percentage can correspond to a fraction of a case per week.

The current weekly workload equals volume multiplied by current minutes. The proposed workload applies the current time to the remaining manual share and the new time to the digital share. Values are rounded only for display. Nonzero chart segments have a minimum visible width of one pixel. Setup, staff training and waiting time are excluded. Compare error rates and service quality before expanding a pilot.

The planner runs locally and does not send its values to the enquiry form. The separate project form sends the Digital Transformation category through the existing contact API. Live storage depends on the existing Prisma database, Redis and rate-limit configuration.

## Verify

To test the calculator without a running server, run the following command from the project root.

```bash
node tools/verify-transformation-48.mjs --simulation
```

With the site running, open a second terminal in the project root to verify both the calculator and the page integration.

```bash
node tools/verify-transformation-48.mjs http://localhost:3000
```

The tests cover 189 comparisons across three examples, 21 slider positions and three time outcomes, plus input limits and formatting. The integration checks cover the page, artwork, form markup, service directory, search and sitemaps. Neither command submits an enquiry.

## Added files

- `public/services/transformation.webp` contains the hero artwork.
- `src/experiences/services/transformation/RolloutPlanner.tsx` renders the light trails, inputs, chart and guidance.
- `src/experiences/services/transformation/model.ts` contains the examples, calculations and validation.
- `src/experiences/services/transformation/transformation.css` styles the page, animations and responsive layout.
- `tools/verify-transformation-48.mjs` runs the automated checks.
- `docs/STUDIO-4.8.md` contains these notes.
