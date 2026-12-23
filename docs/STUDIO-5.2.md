# BiTFORGE Studio 5.2 — Startup Solutions

Apply this patch to Studio 5.1. It replaces only `src/app/(marketing)/solutions/startups/page.tsx`. Back up any changes you made to that page before extraction. No new packages, credentials or database changes are needed.

## Install

Stop your dev server. Place the ZIP next to `package.json` and run the following from the project root.

```bash
unzip -o bitforge-studio-5.2-startup-solutions-patch.zip
node tools/verify-startup-solutions-52.mjs
npm run typecheck && npm run build && npm run dev
```

Open [Startup Solutions](http://localhost:3000/solutions/startups) or choose **Launch a digital product** in the Solutions finder. Use the port printed by Next.js if it differs. Hover over the launch artwork or tap it to replay the lights. Reduced motion preferences apply.

## Try the prototype

1. Select **Try the prototype** and confirm 10:00 for Ada.
2. Switch to Timi. The same time is taken. Select 10:30 and confirm it.
3. Check the studio calendar. Each customer should have a different appointment.
4. Pick 11:00 for Timi. The calendar keeps 10:30 until you confirm the change.
5. Cancel the session and switch to Ada. The freed slot is available again.
6. Use **Reset** to clear the calendar.

The fictional Abuja studio has six half-hour start times in West Africa Time. The example runs entirely in one browser tab. Refreshing clears all appointments. A live multi-user booking service would also need server-side validation, database constraints and access controls. The separate enquiry form uses the existing contact API with the category **Startup Solutions** and requires the site's contact configuration.

## Verify the running site

In another terminal, run the following in the project root.

```bash
node tools/verify-startup-solutions-52.mjs http://localhost:3000
```

The script exercises all 36 pairs of time choices in both booking orders. With a site URL it also checks the page, artwork, service links, enquiry markup, search and sitemap. It submits no form.

## Added files

- `public/solutions/startups.webp` contains the launch illustration.
- `src/experiences/solutions/startups/BookingDemo.tsx` renders the interactive prototype and light effects.
- `src/experiences/solutions/startups/schedule.ts` handles choices, confirmations, rescheduling and cancellation.
- `src/experiences/solutions/startups/startups.css` styles the page.
- `tools/verify-startup-solutions-52.mjs` contains the checks.
- `docs/STUDIO-5.2.md` contains this guide.
