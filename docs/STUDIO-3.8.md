# BiTFORGE Studio 3.8 — The Invitation / Infinite Forge

This incremental patch completes the sixth cinematic homepage chapter.
Apply after Studio 3.7.1 (Tomorrow Engine facade refinement). The five
previously approved scene components, choreography modules, styles and
public assets remain byte-for-byte unchanged.

## Install

Stop Next.js, back up local edits, and unzip into the project root:

```bash
unzip -o /path/to/bitforge-studio-3.8-infinite-forge-patch.zip
npm run typecheck
npm run build
npm run dev
```

Open http://localhost:3000/#forge-6. Scroll up to test the handoff from
The Future, then return to the finale. No new npm dependencies,
environment variables or database changes are required.

## Experience

A conceptual city-shaped cloud of digital fragments appears during the
existing Tomorrow Engine's exit. These fragments spiral into five
sweeping streams of cyan, blue, violet and warm amber energy. Luminous
ribbons, a floating starfield and atmospheric glow form the portal.
The approved BiTFORGE logo returns as nine precisely bevelled meshes,
using the original contour data and face texture from The Forging.
The logo resolves at the center with gentle pointer-responsive tilt.
The circular, open-centered composition intentionally reconnects to
Digital Genesis without duplicating a previous scene.

6,200 deterministic convergence particles on desktop and 2,300 on mobile
are drawn in a single Points object, plus 260/102 ambient stars.
The ten tapered ribbon strips are two layers on each of the five
filaments. Geometry is precomputed and animation takes place in shaders
and lightweight transforms. The new scene is mounted only shortly before
its chapter. The full-screen illustration is decorative; copy and
navigation are ordinary HTML, keyboard-accessible and usable when
visuals are manually paused or reduced motion is preferred.

The primary **Start your project** action links to the existing project
inquiry page /contact/request-demo.
**Replay the journey** links back to #forge-1.
No artificial company metrics or fictitious achievements are included.

## Choreography

Normalized homepage progress is multiplied by five.
- 4.08: Prime the finale in its own Suspense boundary.
- 4.32–4.53: Convergence cloud emerges during the preceding city fade.
- 4.36–4.86: City-shaped particles disperse into the orbital vortex.
- 4.43–4.88: The ribbons, stars and atmospheric glow develop.
- 4.73–4.96: Bevelled BiTFORGE emblem resolves.
- 4.71–4.95: The closing headline brightens and settles.
- 4.96–5.00: The full finale holds, with restrained ambient motion.

The city source is a deterministic approximation of the previous skyline,
not a destructive operation on its 3D meshes. Shared transition particles
are attenuated only from 4.37 onward. Scroll phases are reversible;
idle motion uses elapsed time and does not rewind.

## Manifest

Replaced:
- src/experiences/home/HomeExperience.tsx — chapter 06 copy, primary
  CTA, replay, static artwork and scroll variables.
- src/experiences/home/HomeCanvas.tsx — shared particle attenuation
  during the finale.
- src/experiences/home/CinematicObjects.tsx — replace the original
  portal placeholder, mount and gate the invitation scene.

Added:
- src/experiences/home/invitation.css — chapter-scoped responsive
  composition and static CSS illustration using the existing emblem.
- src/three/studio/InvitationScene.tsx — particles, filament ribbons,
  halo, starfield, 3D emblem and pointer interaction.
- src/three/studio/invitationGeometry.ts — pure logo, filament,
  deterministic particle generation and responsive projection utilities.
- src/three/studio/invitationChoreography.ts — scroll phases.
- tools/verify-invitation-38.mjs — geometry and choreography checks.
- docs/STUDIO-3.8.md — these notes.

## Validation

- TypeScript typecheck passed.
- Production build generated all 96 pages.
- Geometry test: nine original contour meshes, valid bevel and UV
  coordinates, finite deterministic particle sets, reversible scroll
  phases, and portal framing for six representative canvas sizes.
- All four custom shader programs compiled and linked using GLES 3.
- Homepage SSR contains all six chapters and both closing actions.
- /contact/request-demo and the original brand image returned HTTP 200.
- SHA256 verification of all previously existing non-integration
  source/public files passed.

Run `node tools/verify-invitation-38.mjs` for the source geometry tests.
The workspace lacked the local Chromium executable, so the actual browser
appearance, runtime interaction, GPU performance, copy layout and visual
handoff require local review. Shader compilation and projection checks
are not a full browser rendering test.

Please check desktop and mobile, the city-to-portal transition forward
and backward, pause/re-enable, keyboard focus, CTA and replay before
signing off on the homepage.
