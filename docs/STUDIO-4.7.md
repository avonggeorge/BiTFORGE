# BiTFORGE Studio 4.7 — Managed Services

Apply this patch to Studio 4.6. Back up any local edits to `src/app/(marketing)/services/managed-services/page.tsx` before extracting. This is the only existing file the archive replaces. The patch adds six files and needs no new packages, API keys or database migrations.

## Install

Stop the development server. Place the ZIP next to `package.json` and run the following commands in the project root.

```bash
unzip -o bitforge-studio-4.7-managed-services-patch.zip
npm run typecheck && npm run build && npm run dev
```

Open [Managed Services](http://localhost:3000/services/managed-services) on the port shown by Next.js. Hover over the monitor or tap it to replay the light effect. The page respects reduced motion preferences.

## Try the operations desk

Choose **Try the demo**. The exercise simulates a fibre outage at an Abuja office. No test traffic leaves the browser, no real network settings change and no provider is contacted.

| Backup link | Test result | Next action | Verification |
| --- | --- | --- | --- |
| Available | All 20 packets arrive and the link has spare capacity. | Switch to radio. | Check sign-in and file access over radio. Fibre is still offline. |
| Congested | Only 14 of 20 packets arrive and the link is at capacity. | Escalate to the provider. The exercise simulates a repair report. | Check sign-in and file access over fibre. The radio link still needs review. |

After the route changes, the cloud node shows **Test needed**. Choose **Verify access** to complete the exercise. The map and log update at each step. **Replay incident** repeats the selected scenario. Switching scenarios starts a fresh incident. **Reset demo** or a page refresh restores the initial available-link scenario.

The separate project enquiry form uses the existing contact API with the category **Managed Services**. Live storage depends on the existing Prisma database and rate-limit configuration, including Redis. Confirm your support scope, service descriptions and contact details before publication.

## Verify

Test both scenarios without starting the site.

```bash
node tools/verify-managed-47.mjs --simulation
```

With the site running, use a second terminal to check the same logic and verify the route, artwork, links, form markup, search and sitemaps.

```bash
node tools/verify-managed-47.mjs http://localhost:3000
```

Neither test submits an enquiry.

## Added files

- `public/services/managed.webp` supplies the monitor artwork.
- `src/experiences/services/managed/OperationsDesk.tsx` contains the hero effects, interactive map, actions and incident log.
- `src/experiences/services/managed/incident.ts` defines the scenarios, state changes and simulated results.
- `src/experiences/services/managed/managed.css` contains the responsive layout and animations.
- `tools/verify-managed-47.mjs` checks the demo logic and page integration.
- `docs/STUDIO-4.7.md` contains these installation notes.
