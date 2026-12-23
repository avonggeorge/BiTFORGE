# BiTFORGE Studio 6.4 — BitVault

Install on top of Studio 6.3. The only existing file this patch replaces is `src/app/(marketing)/products/bitvault/page.tsx`. Back up any custom edits to that page. No package, database or environment changes are required.

## Local installation

Stop the dev server and put the ZIP beside `package.json`. From the project root run

```bash
unzip -o bitforge-studio-6.4-bitvault-patch.zip
node tools/verify-bitvault-64.mjs
npm run typecheck && npm run build && npm run dev
```

Open [BitVault](http://localhost:3000/products/bitvault) using the port printed by Next.js. You can also follow the next product link on BitCloud.

## Explore the preview

1. Select **Explore records** and open **Test order**. The branch saved BF-1042 once over backup LTE. Fibre recovery still needs a separate test.
2. Switch to **Cloud costs**. The timeline resets to the usage report. Compare the approved QA schedule with the shutdown check. The fictional ₦24,000 forecast covers one week of compute only.
3. Select **Compare access**. Both sections share the case selection. Changing roles only affects the export preview.
4. Choose **Finance** and download the sample text. It includes the usage report, approval and shutdown check. Only Operations gets the server names and job settings.
5. Switch back to **Abuja outage**. With Finance selected, there is no file to download. Select **Audit** for the report, approval and test result.
6. Hover over or tap the vault to replay its lighting sequence. Reduced motion disables the animation.

| Example | Operations | Finance | Audit |
| --- | ---: | ---: | ---: |
| Abuja outage | 4 | 0 | 3 |
| Cloud costs | 4 | 3 | 3 |

## Data boundaries

All eight entries are public, fictional examples bundled with the page. The timeline deliberately lets visitors read them all. The role chooser demonstrates a policy and the text download is created locally. There is no authentication, protected storage or server-side access enforcement. Never place sensitive data in the sample module. A real implementation must authorise each read and export on the server before sending any records to the browser.

The separate project enquiry form uses the existing contact API with category BitVault. It does not attach the preview. Live delivery depends on your contact and database configuration.

## Verification

With the app running, open a second terminal at the project root and run

```bash
node tools/verify-bitvault-64.mjs http://localhost:3000
```

This checks the sample roles, text exports, route, product links, artwork, search, sitemap and form markup. It does not submit the form.

## Files

- `src/app/(marketing)/products/bitvault/page.tsx` provides the route, metadata, contact block and links.
- `src/experiences/products/bitvault/records.ts` defines the sample cases and export rules.
- `src/experiences/products/bitvault/VaultPreview.tsx` renders the interactive preview.
- `src/experiences/products/bitvault/bitvault.css` styles the page.
- `public/products/bitvault.webp` contains the vault illustration.
- `tools/verify-bitvault-64.mjs` checks the model and optional running site.
- `docs/STUDIO-6.4.md` contains this guide.
