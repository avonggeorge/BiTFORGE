# BiTFORGE Studio 6.7 — Integrations

Install after Studio 6.6. The patch replaces only `src/app/(marketing)/products/integrations/page.tsx`. Back up any custom edits to that page before extracting. No new packages, database migrations, credentials or configuration are needed.

## Install

Stop the local development server. Put the ZIP beside `package.json` and run the following commands from the project root.

```bash
unzip -o bitforge-studio-6.7-integrations-patch.zip
node tools/verify-integrations-67.mjs
npm run typecheck && npm run build && npm run dev
```

Open [Integrations](http://localhost:3000/products/integrations) or follow the next link on Enterprise Dashboard. Use the port shown in the terminal if it differs. Hover over or tap the illustration to replay the light pulses. Reduced motion preferences disable the animation.

## Test a delivery

Choose **Try a delivery**, then select **Abuja outage** or **Cloud costs**. The network monitor reports an unavailable fibre link at 09:08 WAT. The cloud billing sample reports a rise from 120 to 240 weekly QA server hours at 10:05 WAT.

| Condition | What to try | Expected result |
| --- | --- | --- |
| Normal delivery | Send the event, then send it again | The desk creates one ticket and recognises the duplicate. |
| Expired access | Send, renew access, then retry | The first attempt is rejected. Renewal creates no ticket. The retry creates one. |
| Lost response | Send and check the desk before retrying | The desk saves one ticket, but the sender receives no confirmation. The retry returns the same ticket. |

The network sample routes to Network operations as NET-042. The cloud sample routes to Cloud operations as QA-016. Choosing a different condition starts a fresh run for that sample. Switching samples preserves the other run. Reloading clears both.

## Inspect the data

Select **Inspect API fields** and compare **Source event** with **Ticket request**. The connector maps the event ID to the external ID. It derives the queue from the event type and builds a summary using the asset. The timestamp and description carry through. The source's internal note stays out of the request.

**Download ticket JSON** always exports the fictional ticket request, even when the source preview is selected. It never exports a credential. The event ID is stable across retries.

## Scope

The delivery model runs in browser memory. The responses, authentication states and ticket IDs are examples. No external monitoring, billing or ticketing provider receives an event. There is no persistent queue or server-side duplicate protection. The other product demos have separate state.

The project enquiry form uses the existing contact API with category Integrations. It sends only the form data and category. Live storage depends on your contact and database configuration.

## Verify

In a second terminal at the project root, run the optional HTTP checks.

```bash
node tools/verify-integrations-67.mjs http://localhost:3000
```

The verifier checks all six paths, field mapping and duplicate handling. With a URL it also checks the route, product links, artwork, search, sitemap and enquiry markup without submitting a message.

## Files

- `src/app/(marketing)/products/integrations/page.tsx` contains the route, metadata, navigation and enquiry block.
- `src/experiences/products/integrations/IntegrationLab.tsx` renders the simulation, delivery log and JSON inspector.
- `src/experiences/products/integrations/delivery.ts` defines the samples, field mapping and retry behaviour.
- `src/experiences/products/integrations/integrations.css` supplies styles and animations.
- `public/products/integrations.webp` contains the connector illustration.
- `tools/verify-integrations-67.mjs` runs the automated checks.
- `docs/STUDIO-6.7.md` contains this guide.
