# BiTFORGE Studio 7.7 — Digital Twins

Apply after Studio 7.6. Extract into the existing project root, replacing the Digital Twins route. No additional npm dependencies.

```bash
npm run typecheck
node tools/verify-twins-77.mjs
npm run build
npm run dev
```

Open http://localhost:3000/technology/digital-twins.

Optional checks with the server running:

```bash
node tools/verify-twins-77.mjs http://localhost:3000
```

## Twin lab

A synthetic campus network includes a gateway, two switches and five access points behind each switch. The UI compares four metrics: gateway probe, internet probe, reachable APs in building A, reachable APs in building B. Select an observed snapshot and a modeled hypothesis to compare the topology and readings. The candidate buttons select each hypothesis consistent with that snapshot.

| Snapshot | Gateway | Internet | AP A | AP B | Consistent hypotheses |
| --- | --- | --- | ---: | ---: | --- |
| Normal | Yes | Yes | 5 | 5 | No fault |
| Building B silent | Yes | Yes | 5 | 0 | Switch B power loss or uplink loss |
| One AP unreachable | Yes | Yes | 5 | 4 | One AP B offline |
| Internet probe fails | Yes | No | 5 | 5 | WAN path loss |
| Gateway unreachable | No | No | 0 | 0 | Gateway path loss |
| Mixed reachability | Yes | Yes | 4 | 3 | None |

The initial selection is building B silent and switch B power loss. The two building B hypotheses are intentionally observationally indistinguishable; checking independent power and uplink evidence is necessary. An exact match means the hypothesis is consistent with the recorded values, not that the cause is proven. The match count weights each metric equally and isn't a probability or confidence score. Unreachable APs are not necessarily powered off. No real devices are polled or modified. The model assumes deterministic reachability under the listed hypotheses, and omits telemetry noise, transient and simultaneous faults, redundancy and changing topology.

The hero is a static optimized WebP with finite CSS scan effects, replayable by pointer/touch and disabled for reduced motion. The existing Inquiry component is reused; live delivery requires separate backend verification.

## Files

- `src/app/(marketing)/technology/digital-twins/page.tsx`
- `src/experiences/technology/twins/TwinLab.tsx`
- `src/experiences/technology/twins/twin.ts`
- `src/experiences/technology/twins/twins.css`
- `public/technology/digital-twins.webp`
- `tools/verify-twins-77.mjs`
- `docs/STUDIO-7.7.md`

Next: Quantum Research.
