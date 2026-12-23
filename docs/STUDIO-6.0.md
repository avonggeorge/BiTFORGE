# BiTFORGE Studio 6.0 — Products

This patch builds the Products overview on Studio 5.6. It replaces only `src/app/(marketing)/products/page.tsx`. Save any edits to that file before extraction. It uses the existing product routes, service page styles and contact form. No new packages, keys or database changes are required.

## Install

Stop the development server. Place the ZIP in the directory containing `package.json` and run these commands there.

```bash
unzip -o bitforge-studio-6.0-products-patch.zip
node tools/verify-products-60.mjs
npm run typecheck && npm run build && npm run dev
```

Open [Products](http://localhost:3000/products) using the port shown by Next.js.

## Explore the page

- Use the five labels on the glass stack to open the existing concept pages. Moving the pointer over the artwork or tapping it replays the light trails. Reduced motion preferences disable animation.
- Select **Explore products**. Follow the branch outage from the first report to the recovery record. Navigate with the product buttons or the previous and next controls. Replay returns to BitCore.
- Switch to **Cloud cost spike** while viewing BitCloud. The same product now compares server hours across two weeks. Switching scenarios preserves the selected product.
- The dashboard and integration cards link to the two other existing Products routes. This patch leaves all seven detail pages unchanged.
- **Talk to us** opens the product enquiry section. Choose a product area or leave **Help me choose** selected. The existing form sends the selection as its category to the site's contact endpoint. Changing the selection preserves unsent text.

The examples and figures are fictional. The walkthrough uses local data, makes no infrastructure changes and has no live AI, billing or monitoring connection. Product features and release dates remain unconfirmed.

## Verify

In a second terminal with the site running, run the following command.

```bash
node tools/verify-products-60.mjs http://localhost:3000
```

This checks the five concepts, ten example steps, seven destinations, artwork, sitemaps, search and form markup. It sends no enquiry. Live storage depends on your contact API and database setup.

## Added files

- `src/experiences/products/catalog.ts` resolves product names and routes from the existing site directory and defines the two scenarios.
- `src/experiences/products/ProductExplorer.tsx` renders the linked illustration, explorer, product links and enquiry selector.
- `src/experiences/products/products.css` styles the overview and its responsive states.
- `public/products/stack.webp` contains the transparent stack illustration.
- `tools/verify-products-60.mjs` contains the local and optional HTTP checks.
- `docs/STUDIO-6.0.md` contains this guide.
