# BiTFORGE Studio 6.1 — BitCore

Install after Studio 6.0. The patch replaces only `src/app/(marketing)/products/bitcore/page.tsx`. Save any local edits to that file before extracting. There are no additional dependencies or database changes.

## Install

Stop the development server. Place the ZIP beside `package.json` and run these commands from the project directory.

```bash
unzip -o bitforge-studio-6.1-bitcore-patch.zip
node tools/verify-bitcore-61.mjs
npm run typecheck && npm run build && npm run dev
```

Open [BitCore](http://localhost:3000/products/bitcore) or select BitCore from the Products overview. Use the local port Next.js prints if it differs. Hover over or tap the illustration to replay the light trails. The page respects reduced motion preferences.

## Try the map

The simulation starts with twelve fictional reports about the same order system. Select any node to see its current reading. Select it again to close the reading. A route can respond even while an application returns an error.

### Incident A — branch connection

1. Choose **Trace the fault**. The gateway responds locally. Abuja is offline while Kano and Lagos can still reach the application.
2. Select **Primary fibre** for the link reading. Try **Escalate to app team** to see why the other branches matter.
3. Select **Test backup link**, **Request approval** and **Switch to LTE**. Until the switch, the backup check is isolated from staff traffic.
4. Select **Run a test order**. The application saves one sample order. The carrier fault stays open because the fibre connection is still down.

### Incident B — shared application

1. Select **Try other incident** or **Incident B**, then **Trace the fault**. All three branches receive HTTP 503.
2. **Test backup link** shows the same error. The current route stays in use.
3. Choose **Escalate to app team**, **Restore the app** and **Run a test order**. The application recovers on the original connection.

**Reset** clears the current incident and selection. Switching incidents starts the selected example from the beginning. All readings, approvals and order records are simulated in the browser. The page does not contact equipment, submit real orders or operate a live monitoring service. BitCore remains a product concept.

## Verification

In another terminal, check the running site with the command below.

```bash
node tools/verify-bitcore-61.mjs http://localhost:3000
```

The script verifies both paths, wrong choices, the approval requirement, recovery states, routes, search, artwork, sitemap and form markup. It sends no enquiry. The enquiry form uses the existing contact API with category **BitCore**. Live storage requires the site's database and contact configuration.

## New files

- `public/products/bitcore.webp` contains the core illustration.
- `src/experiences/products/bitcore/IncidentLab.tsx` renders the hero effects, map and incident controls.
- `src/experiences/products/bitcore/incident.ts` defines the static readings, actions and decision logic.
- `src/experiences/products/bitcore/bitcore.css` contains page styles and animations.
- `tools/verify-bitcore-61.mjs` tests the simulation and optional running site.
- `docs/STUDIO-6.1.md` contains this guide.
