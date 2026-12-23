# BiTFORGE Studio 5.5 — Industry 4.0

Apply after Studio 5.4. The only replacement is `src/app/(marketing)/solutions/industry-4-0/page.tsx`. Save any local edits to that file before extraction. No new packages, credentials or database changes are required.

## Install

Stop the development server and place the patch beside `package.json`. Run these commands from the project root.

```bash
unzip -o bitforge-studio-5.5-industry-4-0-patch.zip
node tools/verify-industry-55.mjs
npm run typecheck && npm run build && npm run dev
```

Open [Industry 4.0](http://localhost:3000/solutions/industry-4-0) or choose **Reduce production downtime** in the Solutions finder. Use the port shown by Next.js if it differs. Hover over or tap the illustration to replay the welding sparks. The shared reduced motion setting applies.

## Try the motor simulator

1. Select **Simulate wear**. Compare the amber trace with the blue dashed line for a past breakdown.
2. Select **Vibration**, then open **Maintenance log**. The example flags two consecutive increases in both signals once the latest reading reaches at least 75 °C and 4 mm/s.
3. Choose **Plan service**. Inspect the last readings before the stop, then show the restart readings. The example assigns 20 minutes to a planned stop.
4. Choose **Compare breakdown** and check the restart after a 95-minute unplanned stop. Use the comparison control to revisit either path.
5. Reset the scenario, then select **Load spike**. Temperature reaches the same 79 °C, but vibration stays low. Check the next samples to see both readings settle.

The horizontal axis counts samples, not minutes. The readings, log, rule and downtime comparison are fictional. They do not provide operating limits, financial estimates or predictions about actual equipment. This browser demo has no live sensor connection, trained model or machinery controls. Reset returns to the baseline and keeps chart display preferences. Refreshing clears local state.

The project enquiry form uses the existing contact API with the category **Industry 4.0**. Live storage requires the site's contact and database configuration.

## Check the running route

In another terminal at the project root, run the following command.

```bash
node tools/verify-industry-55.mjs http://localhost:3000
```

This checks the scenario logic, chart samples, page, artwork, related links, search, sitemap and enquiry markup. It does not submit an enquiry.

## Added files

- `public/solutions/industry.webp` contains the assembly line illustration.
- `src/experiences/solutions/industry/MotorDemo.tsx` renders the welding effects, simulator and charts.
- `src/experiences/solutions/industry/motor.ts` holds the sample data, rule and scenarios.
- `src/experiences/solutions/industry/factory.css` contains the responsive styles.
- `tools/verify-industry-55.mjs` checks the logic and optional running site.
- `docs/STUDIO-5.5.md` contains this guide.
