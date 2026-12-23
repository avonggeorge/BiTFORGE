# BiTFORGE Studio 7.4 — Cloud Computing

Apply after Studio 7.3. Extract the ZIP into the project root with existing files overwritten. It replaces the Cloud Computing route only and adds six supporting files. No new npm dependencies.

```bash
npm run typecheck
node tools/verify-cloud-74.mjs
npm run build
npm run dev
```

Open http://localhost:3000/technology/cloud-computing.

Optional HTTP checks while the server runs:

```bash
node tools/verify-cloud-74.mjs http://localhost:3000
```

## Recovery lab

A fictional campus portal fails at 12:17. Select a recovery design, demand (80, 160 or 240 requests/second), and time before/after the outage. Each server handles 100 requests/second. The primary stays offline. Recovery takes the modeled time and there is no serving traffic during recovery. Four records are committed per minute before failure.

| Scenario | Time to recover | Data gap | Missing records | Served at 160 req/s after recovery |
| --- | ---: | ---: | ---: | ---: |
| Backup and restore | 30 min | 17 min | 68 | 160 |
| Warm standby | 8 min | 2 min | 8 | 100 |
| Synchronous standby | 2 min | 0 min | 0 | 160 |

The default state is warm standby at the instant of outage with 160 req/s demand. Before failure the displayed gap and missing records are zero. The backup is from 12:00 and the asynchronous replica from 12:15. The synchronous replica contains the last confirmed write at 12:17. The simulation assumes a healthy independent site and successful recovery. Durations and server capacity are illustrative, not provider guarantees. The model omits real database capacity, retries, traffic spikes, split-brain prevention implementation, networking complexity, and other failure modes. Missing records are absent from the recovery copy and are not necessarily permanently lost. A restored service can have insufficient capacity. This is a local educational simulation and does not deploy cloud resources.

The artwork has finite hover/tap replay with reduced-motion support inherited from the service shell. The existing inquiry component is reused. Live enquiry storage and delivery require the existing backend to be configured and verified separately.

## Files

- `src/app/(marketing)/technology/cloud-computing/page.tsx`
- `src/experiences/technology/cloud/RecoveryLab.tsx`
- `src/experiences/technology/cloud/recovery.ts`
- `src/experiences/technology/cloud/cloud.css`
- `public/technology/cloud-computing.webp`
- `tools/verify-cloud-74.mjs`
- `docs/STUDIO-7.4.md`

Next: Cybersecurity.
