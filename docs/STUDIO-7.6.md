# BiTFORGE Studio 7.6 — Edge Computing

Apply after Studio 7.5. Extract into your existing project root, allowing the Edge Computing route to be replaced. No new npm dependencies.

```bash
npm run typecheck
node tools/verify-edge-76.mjs
npm run build
npm run dev
```

Open http://localhost:3000/technology/edge-computing.

Optional HTTP checks with the server running:

```bash
node tools/verify-edge-76.mjs http://localhost:3000
```

## Latency lab

A fictional noncritical building sensor workload sends 20, 60 or 120 events/s. Each one-second window is independent. The local gateway accepts up to 80 events/s with a fixed modeled latency of 20 ms (4 ms local RTT plus 16 ms processing). A remote cloud processor accepts up to 200 events/s, with 30 ms compute time plus the WAN round-trip delay. Choose healthy WAN (35 ms), congested WAN (180 ms), or WAN offline (no remote processing).

The target is 100 ms per served event. Cloud-only traffic goes to the cloud, edge-only traffic to the gateway, and hybrid fills the local capacity first and sends overflow to the cloud. Events beyond capacity or unavailable paths count as unserved, not queued. Mean latency weights served events only and is undefined when none are served. The mean may hide late responses, which is why on-time, late and unserved counts are displayed separately.

At the default load of 120 events/s and congested WAN:

| Architecture | On time | Late | Unserved | Mean served latency |
| --- | ---: | ---: | ---: | ---: |
| Cloud only | 0 | 120 | 0 | 210 ms |
| Edge only | 80 | 0 | 40 | 20 ms |
| Hybrid | 80 | 40 | 0 | 83 ms |

The figures are illustrative and do not measure an actual network, represent benchmark claims or guarantee real-world performance. The model omits queues, retries, state synchronization, bandwidth, network jitter, dependencies and recovery. The simulation does not communicate with real devices.

The hero is a static optimized WebP with finite CSS pulse effects, replayable on pointer/touch, and reduced-motion support. The existing Inquiry component is reused. Live inquiry delivery needs the configured backend and has not been confirmed.

## Files

- `src/app/(marketing)/technology/edge-computing/page.tsx`
- `src/experiences/technology/edge/EdgeLab.tsx`
- `src/experiences/technology/edge/latency.ts`
- `src/experiences/technology/edge/edge.css`
- `public/technology/edge-computing.webp`
- `tools/verify-edge-76.mjs`
- `docs/STUDIO-7.6.md`

Next: Digital Twins.
