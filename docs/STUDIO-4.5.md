# BiTFORGE Studio 4.5 — Cybersecurity

Apply after Studio 4.4. This archive replaces the cybersecurity service page at `src/app/(marketing)/services/cybersecurity/page.tsx`. Back up local edits to that page before extracting. The other six files are new. The patch introduces no new dependencies, credentials or database migrations.

## Installation

Stop the development server, place the ZIP beside `package.json` and run these commands from the project root.

```bash
unzip -o bitforge-studio-4.5-cybersecurity-patch.zip
npm run typecheck && npm run build && npm run dev
```

Open [Cybersecurity](http://localhost:3000/services/cybersecurity). Use the port printed by Next.js if it differs. Hover over the shield or tap it to replay the light effects. The page respects the device’s reduced motion preference.

## Try the security dashboard

Select **Try the dashboard**. All incidents, readings and outcomes are fictional. Each button changes local browser state only. The simulator does not connect to a security service or change any real account, document or network.

| Alert | Containment | Verification |
| --- | --- | --- |
| Unrecognised sign-in | Revoke the session | Check that the old session cannot reach staff records. |
| Public folder link | Restrict sharing | Check both guest denial and project member access. |
| Guest network access | Isolate guest traffic | Check that guests retain internet access and only staff can use the printers. |

Drag across the activity chart or focus it and use the arrow keys to inspect individual minutes. Select **Show latest** to return to the most recent reading. Each action appends a simulated reading without changing the earlier history. A zero reading alone does not verify an incident. Use the second action to check the access outcome in the exercise.

Switch between alerts to review progress. **Next alert** skips verified items. **Reset demo** and **Replay demo** clear the exercise. Refreshing the page also resets it.

## Checks

In a second terminal, run the following command from the project root while the site is available.

```bash
node tools/verify-security-45.mjs http://localhost:3000
```

Use `node tools/verify-security-45.mjs --simulation` to check just the 81 alert selections and histories without starting the server. The checks never submit the project form.

The separate project form uses the existing contact API and the Cybersecurity category. Live storage requires the existing Prisma database, Redis and rate-limit configuration. Confirm the service descriptions and contact details before publication.

## Added files

- `public/services/security.webp` supplies the shield artwork.
- `src/experiences/services/security/SecurityDesk.tsx` provides the animation, queue and chart.
- `src/experiences/services/security/incidents.ts` contains sample data and state changes.
- `src/experiences/services/security/security.css` contains the page layout and effects.
- `tools/verify-security-45.mjs` tests the dashboard logic and page integration.
- `docs/STUDIO-4.5.md` contains these installation notes.
