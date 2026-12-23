# BiTFORGE Studio 4.4 — Artificial Intelligence

Apply this patch to Studio 4.3. It replaces only the page at `src/app/(marketing)/services/artificial-intelligence/page.tsx`. Back up any changes you have made to that file. All other files in the archive are new.

## Installation

Stop the development server. Place the ZIP beside `package.json` and run the following commands in your project root.

```bash
unzip -o bitforge-studio-4.4-artificial-intelligence-patch.zip
npm run typecheck && npm run build && npm run dev
```

Open [Artificial Intelligence](http://localhost:3000/services/artificial-intelligence). Adjust the port if Next.js picked another one. No additional dependencies, database migrations or AI service keys are required.

## Review the demos

Select **Try the demos**. Each example keeps its state when you switch panels. Reloading resets all three. Use fictional inputs. The demo code runs in the browser and does not send the text to an API or save it in browser storage.

| Demo | Try this | Expected result |
| --- | --- | --- |
| Ticket routing | Choose Duplicate charge | Billing is suggested. |
| Ticket routing | Enter “login payment failed” | Human review is recommended because the two best matches are close. |
| Latency check | Choose At threshold, then press the right arrow on the focused slider | The result changes from Within limit at 47 ms to Spike detected at 48 ms. |
| Document search | Type “backup” | Section 02 of the fictional handbook appears. |
| Document search | Search for “holiday flights” | No matching passage appears. |

Move the pointer over the brain illustration or tap it to replay the light pulses. The page honours the device’s reduced motion setting.

## How the examples work

- The ticket classifier compares sets of words with 15 labelled examples. Each team gets the cosine similarity of its nearest example. A best score below 0.28 or a lead under 0.12 triggers human review. These illustrative thresholds have not been calibrated on customer tickets. Similarity is not a probability.
- The latency detector calculates the mean of 24 synthetic samples plus three population standard deviations, rounded up. It flags a new value only if it exceeds this threshold. Use representative measurements to set thresholds on actual links.
- Search ranks passages using word overlap with the example question, title and body. It returns the original text. It does not call a generative model.
- The project inquiry form is separate. It submits to the existing contact endpoint under Artificial Intelligence. As in Studio 4.3, live storage depends on the existing Prisma database, Redis and rate-limit settings. Verify the business service descriptions and contact configuration before publication.

## Checks

With the site running, use another terminal in the same project root.

```bash
node tools/verify-intelligence-44.mjs http://localhost:3000
```

To test only the demo logic without starting the site, run `node tools/verify-intelligence-44.mjs --models`. The checks do not submit an inquiry.

## Added files

- `public/services/intelligence.webp` contains the hero illustration.
- `src/experiences/services/ai/IntelligenceLab.tsx` contains the interactive demos and animated SVG overlay.
- `src/experiences/services/ai/models.ts` contains the synthetic examples and local algorithms.
- `src/experiences/services/ai/intelligence.css` controls the layout and motion.
- `tools/verify-intelligence-44.mjs` checks the examples, links and image.
- `docs/STUDIO-4.4.md` contains these notes.
