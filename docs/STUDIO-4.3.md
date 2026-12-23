# BiTFORGE Studio 4.3 — Cloud Infrastructure

Apply after Studio 4.2.1. This patch replaces only the existing Cloud Infrastructure route. Back up any local edits to `src/app/(marketing)/services/cloud-infrastructure/page.tsx` first. It leaves the shared SignalArt hotfix intact. No additional packages, infrastructure accounts or database migrations are required.

## Install

Stop the development server and place the ZIP beside `package.json`. Run the following commands in the project root.

```bash
unzip -o bitforge-studio-4.3-cloud-infrastructure-patch.zip
npm run typecheck && npm run build && npm run dev
```

Open [Cloud Infrastructure](http://localhost:3000/services/cloud-infrastructure). In another terminal, run the checks from the project root. Adjust the port if needed.

```bash
node tools/verify-cloud-43.mjs http://localhost:3000
```

The script checks the capacity calculations, page, image and links. It does not submit an inquiry.

## Try the simulator

Select **Try the simulator**. Each preset resets the slider, server B and the extra server to the selected scenario.

| Scenario | Requests per second | What to try |
| --- | ---: | --- |
| Normal traffic | 150 | Stop server B. Servers A and C each serve 75 requests per second. |
| Traffic spike | 360 | Add server D. The total served rises from 300 to 360. |
| Server outage | 250 | Restart server B. All 250 requests per second now fit. |

The demo uses an illustrative 100 requests per second per server. It splits requests evenly across healthy servers and reports any excess. It assumes instant health checks and capacity changes. It omits queues, retries, startup delays and database limits. Use workload tests to size a real deployment. Controls operate in the browser only.

## Files and integration

- The page imports the existing service layout styles, navigation and inquiry form.
- `public/services/cloud.webp` supplies the hero illustration.
- `src/experiences/services/cloud/CloudLab.tsx` contains the light effects and simulator controls.
- `src/experiences/services/cloud/capacity.ts` calculates server loads.
- `src/experiences/services/cloud/cloud.css` styles the page and honours reduced motion.
- `tools/verify-cloud-43.mjs` runs the checks above.
- `docs/STUDIO-4.3.md` contains these instructions.

Review the scope of the advertised services before publishing. Live inquiries use the existing contact API with the Cloud Infrastructure category. Database access, Redis and the rate limit secret must be configured for successful storage.
