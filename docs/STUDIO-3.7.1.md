# BiTFORGE Studio 3.7.1 — Tomorrow Engine / Facade and Framing

Incremental refinement for Studio 3.7. Install 3.7 first if needed.
This release is based on the user's desktop screenshot of Chapter 05.
The visible towers had no illuminated windows, and the platform was nearly
touching the bottom edge of the viewport. The chapter copy, controls,
transition timeline, all earlier scenes and the static fallback are unchanged.

## Changes

- Replace the custom procedural facade shader with actual instanced planar
  window panels and a standard glass-coloured building material.
- 2,170 facade panels at desktop size; 1,240 on mobile. Panels use one
  instanced mesh (not thousands of draw calls), deterministic lit/unlit
  colours, and matrix updates only during assembly. All four tower faces
  have window panels. Each panel sits just outside the facade, avoiding
  depth fighting with the wall.
- Replace fully illuminated roof slabs with darker caps and narrow
  colour-coded trim; retain the central intelligence spire.
- Size the city against canvas aspect ratio and raise its anchor so the
  platform is separated from the bottom edge.
- Preserve pointer motion, technology perspective selection, city
  objects, staggered building growth and the existing reverse-scroll phases.

## Install

Stop the Next.js server. From the project root, after backing up local edits:

```bash
unzip -o /path/to/bitforge-studio-3.7.1-facade-patch.zip
npm run typecheck
npm run build
npm run dev
```

No package installation is required. Visit http://localhost:3000/#forge-5.

## Validate

Run `node tools/verify-future-371.mjs` for the geometric checks. This test
checks all generated facade panels against their corresponding tower
meshes and projects conservative city bounds at desktop, tablet and mobile
canvas sizes across focus and pointer angles.

Typecheck and production build passed. The six camera-projection checks
and all panel/wall ray tests passed. This is not a full browser visual
test: local Chromium was unavailable, so check the actual appearance,
transitions, performance and lighting in your own browser. Test all
three perspectives and the Pause visuals fallback.

Only the FutureScene component is replaced. The new test and these notes
are added. All other project source and public files are unchanged.
