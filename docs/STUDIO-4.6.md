# BiTFORGE Studio 4.6 — Automation

This patch builds on Studio 4.5. It replaces only `src/app/(marketing)/services/automation/page.tsx` and adds six files. Back up any local edits to that page before extracting the archive. No new packages, credentials or migrations are required.

## Installation

Stop the development server. Place the ZIP next to the project's `package.json` and run these commands from the project root.

```bash
unzip -o bitforge-studio-4.6-automation-patch.zip
npm run typecheck && npm run build && npm run dev
```

Open [Automation](http://localhost:3000/services/automation). Use the port displayed by Next.js if it differs. Hover over or tap the illustration to replay the light effects. The page respects the device's reduced motion setting.

## Try the workflow builder

Select **Build a workflow**. The demo uses local sample data. It never sends messages, creates real tickets or changes inventory.

| Trigger | Sample event | Default condition | Simulated action |
| --- | --- | --- | --- |
| Latency reading | 145 ms | At least 100 ms | Create a ticket |
| Purchase request | ₦185,000 | At least ₦150,000 | Request approval |
| Stock update | 8 units | At most 10 units | Draft a reorder |

1. Select **Run workflow** with the default reading of 145 ms. The condition matches and the builder simulates a ticket.
2. Change **Response time** to 72 and run again. The action is skipped. Set it to 100 to check that **At least** includes the threshold.
3. Switch triggers to load a different example and its available actions. Enter whole numbers from 0 to 99,999,999 using digits only.
4. Compare the three most recent results. **Reset demo** restores the initial example and clears the history. Refreshing also clears it.

The separate **Start a project** enquiry form uses the existing contact API with the Automation category. Live submissions depend on the site's existing database, Redis and rate-limit configuration. Review the service descriptions and contact details before launch.

## Verification

Run the logic checks from the project root without a server.

```bash
node tools/verify-automation-46.mjs --simulation
```

The 81 cases cover all three triggers, each comparison rule and each available action with inputs below, at and above the threshold. Additional checks cover invalid values and unit formatting.

With the site running, use a second terminal to check the rules, page, artwork, service directory, search results and sitemaps.

```bash
node tools/verify-automation-46.mjs http://localhost:3000
```

Neither command submits the enquiry form.

## Added files

- `public/services/automation.webp` contains the hero illustration.
- `src/experiences/services/automation/WorkflowBuilder.tsx` renders the animated illustration, workflow controls and recent results.
- `src/experiences/services/automation/workflows.ts` defines sample events, conditions, actions and evaluation logic.
- `src/experiences/services/automation/automation.css` styles the responsive page and animations.
- `tools/verify-automation-46.mjs` runs the checks.
- `docs/STUDIO-4.6.md` contains these installation notes.
