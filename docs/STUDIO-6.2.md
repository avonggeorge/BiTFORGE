# BiTFORGE Studio 6.2 — BitAI

Apply after Studio 6.1. Only `src/app/(marketing)/products/bitai/page.tsx` replaces an existing file. Save any local edits to that page before extraction. No new dependencies, credentials or database changes are required.

## Install

Stop the local server and put the ZIP beside `package.json`. From the project root run these commands.

```bash
unzip -o bitforge-studio-6.2-bitai-patch.zip
node tools/verify-bitai-62.mjs
npm run typecheck && npm run build && npm run dev
```

Open [BitAI](http://localhost:3000/products/bitai) or follow the BitAI label on the Products overview. Use the port printed by Next.js if different. Hover over or tap the orb to replay its light effects. The page respects reduced motion preferences.

## Compare cases

Select **Try the analysis**. The preview uses fictional records and fixed rules in the browser. It has no connection to a model, billing system or monitoring service. The source counter shows how many records are included. It does not estimate confidence.

| Sample | Records to select | Suggested cause | Suggested team |
|---|---|---|---|
| Incident A | Branch checks and gateway log | Fibre link failure in Abuja | Network operations |
| Incident B | Branch checks and gateway log | Shared service failure across three branches | Application support |
| Cloud costs | Usage report and schedule history | Missed shutdowns on test servers | Cloud operations |

1. Compare both incidents before and after adding the branch checks. Twelve calls from one location can occur during a wider outage.
2. Add the second required record to unlock **Review handoff**. Select the optional third source to see what further evidence supports the suggestion or remains inconclusive.
3. Choose a receiving team. The sample updates locally and only includes selected records. **Copy handoff** requests clipboard access. If unavailable, use the manual copy command on the selected text.
4. Change the evidence to close the old handoff. Reset clears the current selection. Switching samples starts a new analysis.

No ticket is sent, no approval is granted and no infrastructure is changed. The separate pilot enquiry uses the existing contact API with category **BitAI**. Live storage requires your site's contact and database configuration.

## Verify a running site

Open another terminal and run the command below. The HTTP checks do not submit an enquiry.

```bash
node tools/verify-bitai-62.mjs http://localhost:3000
```

## Added files

- `public/products/bitai.webp` contains the orb artwork.
- `src/experiences/products/bitai/AnalysisLab.tsx` renders the artwork, source selector and handoff preview.
- `src/experiences/products/bitai/analysis.ts` defines the cases, evidence rules and handoff text.
- `src/experiences/products/bitai/bitai.css` contains scoped page styles and animation.
- `tools/verify-bitai-62.mjs` checks source combinations, drafts and the optional running site.
- `docs/STUDIO-6.2.md` contains this guide.
