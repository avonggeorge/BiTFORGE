# BiTFORGE Studio 5.6 — Infrastructure Modernization

Apply this patch after Studio 5.5. The only existing file it replaces is `src/app/(marketing)/solutions/infrastructure-modernization/page.tsx`. Back up any local edits to that page before extraction. No dependency, database or configuration changes are required.

## Install

Stop the dev server, put the ZIP beside `package.json` and run these commands in the project directory.

```bash
unzip -o bitforge-studio-5.6-infrastructure-modernization-patch.zip
node tools/verify-migration-56.mjs
npm run typecheck && npm run build && npm run dev
```

Open [Infrastructure Modernization](http://localhost:3000/solutions/infrastructure-modernization) or select **Replace ageing infrastructure** in the Solutions finder. Hover over or tap the servers to replay the light trails. The page respects the reduced motion preference.

## Exercise the migration

1. Select **Try a migration** and **Move 10%**. Confirm that 100 of the 1,000 simulated requests reach the new server.
2. Select **50% with slowdown**. The database runs out of connections in this scenario. The p95 response time reaches 684 ms and 18 requests fail. The demo blocks further traffic increases.
3. Select **Roll back**. The original server receives all 1,000 requests in the next batch. Open **Migration log** to compare the batches.
4. Choose **Fix and retry at 10%**, then **Move to 50%**. The new server now handles its share within the example limits.
5. Choose **Move to 100%** and **Run final check**. Review the second full batch. Use **Replay migration** to start over or try a voluntary rollback before the final check.

The response time and failure count cover both servers together. The fictional limits of 300 ms at the 95th percentile and five failures per 1,000 requests illustrate a decision rule. Choose real limits using your own service objectives. This browser-only example uses fixed samples and retains the last six steps in memory. It has no production connection. Rolling back read traffic does not reconcile database writes.

## Verify the running site

In a second terminal, run the following command with the port shown by Next.js.

```bash
node tools/verify-migration-56.mjs http://localhost:3000
```

The check verifies the migration logic, page, service links, artwork, search, sitemap and form markup. It does not submit an enquiry. The form uses the existing contact endpoint with category **Infrastructure Modernization**. Live delivery depends on the site's contact and database configuration.

## Added files

- `public/solutions/migration.webp` contains the server illustration.
- `src/experiences/solutions/migration/MigrationDemo.tsx` renders the interactive diagram, history and hero effects.
- `src/experiences/solutions/migration/traffic.ts` defines sample batches and allowed transitions.
- `src/experiences/solutions/migration/migration.css` contains the page styles.
- `tools/verify-migration-56.mjs` checks the simulation and optional running site.
- `docs/STUDIO-5.6.md` contains this guide.
