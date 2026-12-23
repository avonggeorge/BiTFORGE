# BiTFORGE Studio 5.3 — Government Solutions

Apply this patch after Studio 5.2. It replaces only `src/app/(marketing)/solutions/government/page.tsx`. Back up local edits to that file before extraction. No new packages, credentials or database changes are needed.

## Install

Stop the dev server and place the patch beside `package.json`. Run the following commands from the project root.

```bash
unzip -o bitforge-studio-5.3-government-solutions-patch.zip
node tools/verify-government-solutions-53.mjs
npm run typecheck && npm run build && npm run dev
```

Open [Government Solutions](http://localhost:3000/solutions/government) or choose **Move public services online** in the Solutions finder. Use the port printed by Next.js if it differs. Hover over or tap the civic hall to replay the lights. The page respects reduced motion preferences.

## Try the permit demo

1. Choose a sample event and keep **Exits unmarked** selected.
2. Turn on **Simulate connection loss**. The draft stays in the current tab. Choose **Reconnect** to resume.
3. Select **Submit application** and then **Review as staff**.
4. Request a correction. Switch back to the applicant, choose **Exits marked** and resubmit.
5. Review the revised plan, approve the request and view the decision as the applicant. Check that the reference stays the same throughout the five history entries.
6. Reset the demo. Select the marked plan from the start to see the shorter approval path.

The permit process, events, reference and review criteria are fictional. The two views illustrate a workflow. All demo data stays in memory and clears on reload. The connection switch simulates an interruption within the demo. It does not change network settings. An operational service would require authenticated roles, server-side checks, durable records and the agency's own policies.

The separate project enquiry form uses the site's existing contact API, with **Government Solutions** as the category. Live submission requires the existing contact service and database configuration.

## Check the running page

From another terminal in the project root, run the following command.

```bash
node tools/verify-government-solutions-53.mjs http://localhost:3000
```

This checks the permit logic, HTML, artwork, related destinations, search, sitemap and enquiry markup. It does not submit an enquiry.

## Added files

- `public/solutions/government.webp` contains the civic hall illustration.
- `src/experiences/solutions/government/PermitDemo.tsx` renders the artwork effects, sample plans, role controls and case history.
- `src/experiences/solutions/government/permit.ts` defines the demo workflow.
- `src/experiences/solutions/government/government.css` styles the responsive layout.
- `tools/verify-government-solutions-53.mjs` tests the workflow and the running route.
- `docs/STUDIO-5.3.md` contains this guide.
