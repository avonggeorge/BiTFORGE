# BiTFORGE Studio 6.6 — Enterprise Dashboard

Install after Studio 6.5. The dashboard reads the earlier BitVault sample records and BitCloud cost model. This patch replaces only `src/app/(marketing)/products/enterprise-dashboard/page.tsx`. Back up any custom edits to that page before extracting. No new dependencies, configuration or migrations are required.

## Install

Stop the development server and put the ZIP beside `package.json`. From the project root run

```bash
unzip -o bitforge-studio-6.6-enterprise-dashboard-patch.zip
node tools/verify-dashboard-66.mjs
npm run typecheck && npm run build && npm run dev
```

Open [Enterprise Dashboard](http://localhost:3000/products/enterprise-dashboard) or follow the next link on BitFlow. If Next.js selects another port, use the URL in your terminal. Hover over or tap the illustration to replay the light animation. The page respects reduced motion preferences.

## Replay a shift

Select **Open dashboard**. The initial 10:05 WAT view shows both cases. Choose any timestamp or use the previous and next buttons. Rewinding hides later records and recalculates the handover.

| WAT | Event | Next owner |
| --- | --- | --- |
| 09:08 | Abuja loses access to orders | Network lead |
| 09:14 | Backup switch approved | Network engineer |
| 09:17 | Abuja traffic moves to LTE, test still pending | Abuja branch |
| 09:23 | Test order saved once, primary fibre still needs repair | Network operations |
| 10:05 | Weekly QA compute doubles from ₦24,000 to ₦48,000 | QA lead |
| 11:20 | Weekday shutdown approved | Platform engineer |
| 11:36 | Stop job restored | Cloud analyst |
| 16:05 | Three test servers confirmed stopped | Finance |

A site counts as ready after the test succeeds. A verified change can still require follow-up. The next week's ₦24,000 estimate appears only after the shutdown check. It assumes three servers run eight hours per weekday for five days at a fictional ₦200 per hour. It excludes storage, transfers and taxes.

**Download handover** creates a local UTF-8 text file for the selected time with service status, reported costs, the latest update on every available case, owners and next steps. Selecting a case changes the detail panel only.

**Review cases** shows all available entries for the selected case. BitCore opens the branch map, BitCloud provides branch checks and cost modelling, BitAI reviews evidence, BitFlow simulates changes and BitVault shows the sample archive. Each linked demo has its own controls. This replay has no live monitoring or production credentials and does not sync changes between demos.

The project enquiry form sends its own fields and the category Enterprise Dashboard to the existing contact endpoint. It does not attach the handover. Live storage requires your contact and database configuration.

## Verification

With the server running, use a second terminal at the project root.

```bash
node tools/verify-dashboard-66.mjs http://localhost:3000
```

The script checks the eight events in both directions, owners, branch state, forecast timing and handover contents. With a URL it also checks the route, product links, illustration, search, sitemap and enquiry markup without submitting an enquiry.

## Patch files

- `src/app/(marketing)/products/enterprise-dashboard/page.tsx` provides the route, metadata and enquiry block.
- `src/experiences/products/dashboard/OperationsDesk.tsx` renders the timeline, panels and case details.
- `src/experiences/products/dashboard/snapshot.ts` derives the selected state and handover.
- `src/experiences/products/dashboard/dashboard.css` contains scoped layout and motion rules.
- `public/products/enterprise-dashboard.webp` contains the hero illustration.
- `tools/verify-dashboard-66.mjs` runs sample and optional HTTP checks.
- `docs/STUDIO-6.6.md` contains this guide.
