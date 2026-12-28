# BiTFORGE Studio 9.7 — Global Presence

Route: /company/global-presence

Extract into the existing project root on top of Studio 9.6. No dependencies, environment files or previous routes are replaced. The globe reuses the existing ecosystem assets at public/models/ecosystem/earth-mask.png and earth-static.png, supplied by previous homepage patches.

## Experience
- Nigeria-rooted 2036 collaboration vision.
- Interactive canvas-based orthographic projection of 3D geographic vectors, with a luminous point-cloud globe, regional focus transitions, a raised great-circle connection and animated pulse.
- Five perspectives: Africa, Europe, Middle East, Asia-Pacific, Americas. Reference cities are illustrative destinations, not office locations.
- Region buttons update the view, potential priorities and related technology/service link.
- Pause/resume, reduced-motion preference, capped pixel ratio, frame throttling, static image fallback, offscreen rendering suppression and cleanup.
- No live network, guaranteed international delivery, active office or confirmed alliance is asserted. The map is a schematic vision, not a navigation map.
- Existing location and inquiry routes remain unchanged.

## Verification
```bash
npm run typecheck
npm run build
npm run dev
# Separate terminal
node tools/verify-presence-97.mjs http://localhost:3000
```
Review the globe and all region controls, motion preferences, layout and related links at http://localhost:3000/company/global-presence.

Next: Studio 10.0 — Resources overview.
