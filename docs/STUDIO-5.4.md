# BiTFORGE Studio 5.4 — Smart Cities

Install after Studio 5.3. The patch replaces only `src/app/(marketing)/solutions/smart-cities/page.tsx`. Back up any edits to that file before extracting. No new packages, credentials or database changes are required.

## Installation

Stop the development server and put the ZIP next to `package.json`. Run these commands from the project root.

```bash
unzip -o bitforge-studio-5.4-smart-cities-patch.zip
node tools/verify-smart-cities-54.mjs
npm run typecheck && npm run build && npm run dev
```

Open [Smart Cities](http://localhost:3000/solutions/smart-cities) or select **Monitor city infrastructure** in the Solutions finder. Use the port printed by Next.js if it differs. Tap or hover over the skyline to replay the light effects. The page respects reduced motion preferences.

## Try two faults at once

1. Select **Try the demo**. With light 03 selected, choose **Simulate outage**. The controller stays online and reports 0 W. Dispatch the lighting crew.
2. Select light 04 and choose **Lose signal**. The lamp stays lit in this example. Its controller is offline, so the operator cannot see a power reading. Two cases are now open.
3. Dispatch the network crew and record a repair. Try **Fail check**. The crew remains assigned.
4. Record the repair again and select **Verify recovery**. The simulated controller reports 60 W and the case closes.
5. Return to light 03. Record the repair and verify recovery. Both cases should now be closed.
6. **Reset all** restores all five lights. Use Tab and Enter or Space to operate the controls with a keyboard.

All readings, locations and crew assignments are fictional. The illustration shows the physical street while the operator panel shows the available readings. The example runs in one browser tab and resets on reload. It has no connection to live controllers or dispatch systems. The separate project enquiry form uses the existing contact API with the category **Smart Cities**.

## Verify the running site

Open a second terminal in the project root and run the following command.

```bash
node tools/verify-smart-cities-54.mjs http://localhost:3000
```

The script checks the demo logic, page markup, artwork, related routes, search and sitemap. It does not submit an enquiry.

## Added files

- `public/solutions/smart-cities.webp` contains the skyline illustration.
- `src/experiences/solutions/smart-cities/StreetMonitor.tsx` renders the animated skyline and interactive street.
- `src/experiences/solutions/smart-cities/lights.ts` manages each case and its displayed readings.
- `src/experiences/solutions/smart-cities/city.css` styles the page and responsive street illustration.
- `tools/verify-smart-cities-54.mjs` tests the demo and optional site URL.
- `docs/STUDIO-5.4.md` contains this guide.
