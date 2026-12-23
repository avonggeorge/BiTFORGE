# BiTFORGE Studio 6.5 — BitFlow

Install after Studio 6.4. This patch replaces only `src/app/(marketing)/products/bitflow/page.tsx`. Back up any edits to that page before extracting. No dependencies, database migrations or environment changes are required.

## Install locally

Stop the development server and place the ZIP beside `package.json`. Run the following commands from the project root.

```bash
unzip -o bitforge-studio-6.5-bitflow-patch.zip
node tools/verify-bitflow-65.mjs
npm run typecheck && npm run build && npm run dev
```

Open [BitFlow](http://localhost:3000/products/bitflow) or follow the next product link on BitVault. Use the port shown in your terminal if it differs. Hover over or tap the illustration to replay the light pulses. Reduced motion disables the animation.

## Try both workflows

| Scenario | Who approves | What changes | What confirms success |
| --- | --- | --- | --- |
| Abuja outage · NET-042 | Network lead | Move Abuja order traffic to backup LTE | Order BF-1042 exists exactly once |
| Cloud costs · QA-016 | QA lead | Restore the weekday shutdown at 16:00 WAT | Three test servers stop while production stays online |

1. Choose **Try a workflow** and **Request approval**. At the review step, try **Ask for details**. Attach the requested information and approve the change.
2. Apply the change. Select the normal check for the direct path or **Simulate a failed check** to see how the team handles an exception.
3. In Abuja, look up the existing order before confirming its ID. In the cloud scenario, correct the missing label and retry only QA-03. A separate check confirms the result.
4. Open **Review activity** to see the latest action first. Compare the sample with the records on BitVault. The BitVault examples are fixed and independent of these runs.
5. Switch workflows at any point. Each keeps its own progress while the page is open. Reset affects only the selected workflow. A reload starts both from the beginning.

## Scope

All actions are local simulations. The page does not send approval messages, change network routes, submit orders, stop servers, authenticate users or store an audit trail. The separate project enquiry form sends its fields and category BitFlow to the existing contact API. Its live delivery depends on the site's contact and database configuration.

## Verify a running site

In another terminal, run the optional route checks from the project root.

```bash
node tools/verify-bitflow-65.mjs http://localhost:3000
```

The verifier exercises all eight paths and rejects out-of-order transitions. With a URL it also checks the page, links, artwork, search, sitemap and enquiry markup. It never submits a form.

## Files

- `src/app/(marketing)/products/bitflow/page.tsx` contains the route, metadata, links and contact block.
- `src/experiences/products/bitflow/workflows.ts` defines the scenarios and transitions.
- `src/experiences/products/bitflow/FlowPreview.tsx` renders the controls and activity log.
- `src/experiences/products/bitflow/bitflow.css` provides scoped styles and motion.
- `public/products/bitflow.webp` contains the hero illustration.
- `tools/verify-bitflow-65.mjs` checks the model and optional running site.
- `docs/STUDIO-6.5.md` contains this guide.
