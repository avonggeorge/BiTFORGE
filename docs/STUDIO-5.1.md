# BiTFORGE Studio 5.1 — Enterprise Solutions

Apply this patch to Studio 5.0. It replaces only the enterprise page at `src/app/(marketing)/solutions/enterprise/page.tsx`. Save any local edits to that file before installing. The Solutions overview and Enterprise Systems service have separate routes and remain unchanged.

## Install and check

Stop the development server. Place the ZIP next to `package.json` and run these commands from the project root.

```bash
unzip -o bitforge-studio-5.1-enterprise-solutions-patch.zip
node tools/verify-enterprise-solutions-51.mjs
npm run typecheck && npm run build && npm run dev
```

Open [Enterprise Solutions](http://localhost:3000/solutions/enterprise) or follow **Connect teams and records** → **Explore solution** from the Solutions finder. Use the port printed by Next.js if it differs.

With the site running, check the route in another terminal from the project root.

```bash
node tools/verify-enterprise-solutions-51.mjs http://localhost:3000
```

This checks the examples, HTML, illustration, related services, search and sitemap. It never submits a form. No package or database changes are required.

## Review an order

Each example uses fictional records. The amounts are illustrative whole naira values without delivery fees or tax. The figures do not represent BiTFORGE prices.

| Branch | Difference | Simulated action | Matched total |
| --- | --- | --- | --- |
| Abuja | Two cancelled switches remain on the invoice | Apply a ₦150,000 credit | ₦750,000 |
| Kano | One transfer lacks an order number | Link a verified ₦180,000 receipt | ₦480,000 |
| Lagos | Two invoices refer to one delivery | Reverse a ₦440,000 duplicate | ₦440,000 |

Try switching branches after a correction. Each branch keeps its own progress until you undo the correction, reset all orders or reload the page. The demo runs in the browser and cannot post transactions. The separate project form uses the existing contact API with the category **Enterprise Solutions**. Live submissions require the existing contact service and database configuration.

## Files added

- `public/solutions/enterprise.webp` contains the connected campus illustration.
- `src/experiences/solutions/enterprise/OrderReview.tsx` handles the light effects, order selection and review controls.
- `src/experiences/solutions/enterprise/orders.ts` holds the three examples and balance calculations.
- `src/experiences/solutions/enterprise/operations.css` styles the page. The shared reduced motion setting applies.
- `tools/verify-enterprise-solutions-51.mjs` checks the order model and optionally the running site.
- `docs/STUDIO-5.1.md` contains these notes.
