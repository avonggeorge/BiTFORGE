# BiTFORGE Studio 7.1 — Artificial Intelligence

This patch builds the first detail page in Technology. It replaces only `src/app/(marketing)/technology/artificial-intelligence/page.tsx` in a Studio 7.0 installation. The existing AI service and BitAI product pages stay unchanged.

## Install

Stop the development server and back up any custom changes to the route above. Put the downloaded ZIP beside `package.json` and run these commands from the project root.

```bash
unzip -o bitforge-studio-7.1-artificial-intelligence-patch.zip
node tools/verify-ai-71.mjs
npm run typecheck && npm run build && npm run dev
```

Open [Artificial Intelligence](http://localhost:3000/technology/artificial-intelligence) or choose the first topic on [Technology](http://localhost:3000/technology). Use the port shown by Next.js if it differs. Hover over or tap the illustration to replay the animation. Reduced motion preferences disable the light effects.

No additional packages, AI provider credentials or database changes are required.

## Review a campus outage

Choose **Review reports**. Access point B01 at the library is the reference incident. The help desk needs to decide which of four further reports share its fault.

1. Keep the voting threshold at **2 of 3**. Select **Study hall** and expand the explanation to inspect the three nearest examples.
2. B03 has an unplugged power injector. Choose **Keep separate**.
3. Select **Media lab**. Its log shows a failure at 09:00 even though staff reported it seven minutes later. Choose **Group with B01**.
4. Select **Check against repairs**. The model gets two of the four decisions right. With both corrections, the review gets all four right.
5. Change the threshold to **3 of 3**. The model now gets three right. Your manual choices remain in place.
6. **Use model** removes the override for the selected report. **Reset review** clears all overrides, hides the findings and restores the original threshold.

| Report | Votes to group | Two votes required | Three votes required | Confirmed outcome |
| --- | --- | --- | --- | --- |
| B02 Archives | 3 | Group | Group | Shared fault |
| B03 Study hall | 2 | Group | Separate | Independent fault |
| B04 Media lab | 1 | Separate | Separate | Shared fault |
| A02 Admin office | 0 | Separate | Separate | Independent fault |

## How the model works

A three-nearest-neighbours classifier runs in the browser. It compares each pair against 12 fictional examples. Distance starts with the absolute difference in reporting gaps, in minutes. A mismatch on the same-switch flag adds 10, as does a mismatch on the same-symptom flag. Ties follow the order in the example list.

The classifier only sees these three features. Notes and repair outcomes stay outside the prediction. Changing a decision affects the review and does not retrain the classifier. The four results illustrate the effect of the threshold on this exercise. They cannot establish real-world accuracy.

The demo has no access to campus equipment, live tickets or remote AI services. A reload clears choices. The separate enquiry form uses the existing contact API with category Artificial Intelligence. Live storage depends on the existing server configuration.

## Verify a running installation

In a second terminal at the project root, run the optional HTTP checks.

```bash
node tools/verify-ai-71.mjs http://localhost:3000
```

The verifier checks the three closest examples for each report and all 162 combinations of thresholds and decisions. With a URL, it also checks the route, artwork, related pages, search, sitemaps and enquiry form markup. It sends no message.

## Files

- `src/app/(marketing)/technology/artificial-intelligence/page.tsx` contains the route, metadata, method explanation, enquiry form and navigation.
- `src/experiences/technology/ai/FaultReview.tsx` renders the animated illustration and interactive review.
- `src/experiences/technology/ai/model.ts` contains the fictional data, classifier and scoring logic.
- `src/experiences/technology/ai/ai.css` supplies the responsive styles and light effects.
- `public/technology/artificial-intelligence.webp` contains the illustration.
- `tools/verify-ai-71.mjs` runs the automated checks.
- `docs/STUDIO-7.1.md` contains this guide.
