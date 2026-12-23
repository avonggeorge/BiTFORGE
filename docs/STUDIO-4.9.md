# BiTFORGE Studio 4.9 — Enterprise Systems

Apply this patch after Studio 4.8. It replaces `src/app/(marketing)/services/enterprise-systems/page.tsx` and adds the six files listed below. Preserve any local edits to that page before extracting. No new dependencies, migrations or credentials are required.

## Installation

Stop the development server. Place the ZIP beside `package.json` and run these commands from the project root.

```bash
unzip -o bitforge-studio-4.9-enterprise-systems-patch.zip
npm run typecheck && npm run build && npm run dev
```

Open [Enterprise Systems](http://localhost:3000/services/enterprise-systems). If Next.js selects a different port, use that port instead. Hover over or tap the illustration to replay its light effects. The page honours reduced motion preferences.

## Try the order demo

Select **Try the demo**. The simulated warehouse starts with eight Wi-Fi access points. Each unit has a fictional price of ₦45,000. The default order requests four units. No external system receives the order and no money changes hands.

| Stage | On hand | Reserved | Available | Invoice balance |
| --- | ---: | ---: | ---: | ---: |
| Draft | 8 | 0 | 8 | No invoice |
| Reserve stock | 8 | 4 | 4 | No invoice |
| Dispatch and invoice | 4 | 0 | 4 | ₦180,000 |
| Record payment | 4 | 0 | 4 | ₦0 |

- Use the quantity buttons to select 1–12 units in a draft. To change a reserved quantity, choose **Release stock** first.
- Try requesting ten units from the initial eight. **Receive stock** simulates delivery of the missing two. You can also reduce the order to fit available stock.
- **New order** retains remaining inventory, the last three payments and the total received across all paid orders. **Reset demo** or a page reload clears the local exercise.
- The separate enquiry form uses the existing contact API with the Enterprise Systems category. Live storage requires the existing Prisma database and rate-limit configuration, including Redis.

## Verify

Run the logic checks without starting the site.

```bash
node tools/verify-enterprise-49.mjs --simulation
```

With the site running, use a second terminal in the project root to verify the same order checks plus the service page, image, navigation, search, sitemaps and enquiry form markup.

```bash
node tools/verify-enterprise-49.mjs http://localhost:3000
```

The checks cover 108 combinations of initial stock and requested quantity, repeated commands, reservation releases and ten consecutive orders. Neither command submits an enquiry.

## Added files

- `public/services/enterprise.webp` supplies the hero artwork.
- `src/experiences/services/enterprise/OrderDesk.tsx` renders the animation, order controls, department records and payment history.
- `src/experiences/services/enterprise/orders.ts` defines sample data, order transitions and stock and payment calculations.
- `src/experiences/services/enterprise/enterprise.css` styles the responsive layout and effects.
- `tools/verify-enterprise-49.mjs` checks the order logic and integration.
- `docs/STUDIO-4.9.md` contains these notes.
