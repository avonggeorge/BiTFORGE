# BiTFORGE Studio 6.3 — BitCloud

Install after Studio 6.2. The patch only replaces `src/app/(marketing)/products/bitcloud/page.tsx`. Back up local edits to that page before extracting. No dependency, configuration or database changes are needed.

## Install

Stop your local server and place the ZIP beside `package.json`. Run these commands from your project root.

```bash
unzip -o bitforge-studio-6.3-bitcloud-patch.zip
node tools/verify-bitcloud-63.mjs
npm run typecheck && npm run build && npm run dev
```

Open [BitCloud](http://localhost:3000/products/bitcloud) or choose BitCloud on the Products overview. Use the port printed by Next.js if it differs. Hover over or tap the cloud to replay the light trails. The page respects reduced motion preferences.

## Explore the compute bill

1. Select **Explore usage**. Inspect the hourly bars for three QA servers, then switch between **CPU** and **Memory**. Each reading covers the hour starting at the displayed time in West Africa Time.
2. The deployment removed the 16:00 shutdown rule. The team now runs three servers for 16 hours on each of five weekdays. This totals 240 server hours, up from 120.
3. Move **Weekday shutdown** between 16:00 and midnight. Each hour earlier removes 15 weekly server hours. The chart fades the excluded hours while keeping their original readings visible for comparison.
4. Try **Preview 16:00** and expand **How the estimate works**. **Reset schedule** returns to midnight without changing the selected metric or hour.

| Weekday stop | Server hours | Weekly compute | Difference from midnight |
|---|---:|---:|---:|
| 16:00 | 120 | ₦24,000 | ₦24,000 |
| 18:00 | 150 | ₦30,000 | ₦18,000 |
| 20:00 | 180 | ₦36,000 | ₦12,000 |
| Midnight | 240 | ₦48,000 | ₦0 |

This concept uses a fictional ₦200 per running server hour, excluding storage, transfer and taxes. It makes no requests to cloud accounts and cannot start or stop infrastructure. Low utilisation alone cannot tell you whether scheduled work is safe to interrupt.

## Compare service checks

- **Abuja outage** shows a single timeout. Follow the BitCore link to inspect the branch route.
- **Service error** shows HTTP 503 at all three sites. Follow the BitAI link to review incident evidence.
- **Healthy** shows sample response times from Abuja, Kano and Lagos. The link leads to Cloud Infrastructure services.

All data is simulated. The separate enquiry form sends category **BitCloud** to the existing contact API. Live storage requires your own contact and database configuration.

## Verify the running site

In a second terminal, run the optional HTTP checks. They do not send an enquiry.

```bash
node tools/verify-bitcloud-63.mjs http://localhost:3000
```

## Added files

- `public/products/bitcloud.webp` contains the glass cloud illustration.
- `src/experiences/products/bitcloud/CloudPreview.tsx` renders the artwork, chart, schedule and service checks.
- `src/experiences/products/bitcloud/usage.ts` defines sample readings and the cost calculation.
- `src/experiences/products/bitcloud/bitcloud.css` contains scoped styles and animation.
- `tools/verify-bitcloud-63.mjs` verifies the logic and optional running site.
- `docs/STUDIO-6.3.md` contains this guide.
