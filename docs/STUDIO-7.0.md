# BiTFORGE Studio 7.0 — Technology

Install this patch after Studio 6.7. It replaces the Technology overview and adds a campus Wi-Fi simulator and a directory for the eight existing technology pages. The individual topic pages stay unchanged. No new packages, credentials or database migrations are required.

## Install

Stop the development server and back up local edits to `src/app/(marketing)/technology/page.tsx`. Put the ZIP beside `package.json` and run these commands from the project root.

```bash
unzip -o bitforge-studio-7.0-technology-patch.zip
node tools/verify-technology-70.mjs
npm run typecheck && npm run build && npm run dev
```

Open [Technology](http://localhost:3000/technology) or follow the next link on Integrations. Use the port shown by Next.js if it differs. Hover over or tap the crystal to replay the light pulses. Reduced motion preferences disable the animation.

## Try a campus outage

Select **Try the simulator** and follow the steps in order. Each count shows how many of the ten access points have a working path to the service.

| Action | Internet route | Internet access | Local library |
| --- | --- | --- | --- |
| Start with both switches powered | Primary | 10 | 10 |
| Turn off the primary internet link | Offline | 0 | 10 |
| Enable the backup internet link | Backup | 10 | 10 |
| Turn off switch B power | Backup | 5 | 5 |
| Turn off the backup link | Offline | 0 | 5 |
| Restore the primary link | Primary | 5 | 5 |
| Enable the backup link again | Primary | 5 | 5 |
| Restore switch B power | Primary | 10 | 10 |

Select **Reset network** to disable the backup and restore the starting configuration. Reloading also resets the model.

### Model assumptions

Each building has one switch and five access points. The router, switch A and library server stay powered. The library connects directly to the router and supports local sign-in. An independent backup link takes over automatically when enabled and the primary link fails. A backup link cannot restore power to switch B.

The local server and backup link are illustrative additions. The model runs entirely in the browser and never reads or changes a physical network. It omits overlapping radio coverage, capacity limits and failover delays.

## Explore the directory

**All** shows eight topics. **AI & data** shows three, **Infrastructure** shows three and **Modelling & research** shows two. Each card opens its existing topic page. The project enquiry form uses the existing contact API with category Technology. Enquiry storage depends on your server and database configuration.

## Verify a running site

In a second terminal at the project root, run the following check against the local server.

```bash
node tools/verify-technology-70.mjs http://localhost:3000
```

The script checks all eight network states, filter results and topic destinations. With a URL it also checks the overview, detail pages, artwork, navigation, search, sitemaps and form markup. It sends no enquiry.

## Patch contents

- `src/app/(marketing)/technology/page.tsx` replaces the overview route and supplies metadata, links and the enquiry section.
- `src/experiences/technology/Technology.tsx` implements the illustration effects, network controls, diagram and directory.
- `src/experiences/technology/overview.ts` defines the simulator rules and topics.
- `src/experiences/technology/technology.css` styles the overview and handles reduced motion.
- `public/technology/overview.webp` contains the hero illustration.
- `tools/verify-technology-70.mjs` verifies the model and site.
- `docs/STUDIO-7.0.md` contains this guide.
