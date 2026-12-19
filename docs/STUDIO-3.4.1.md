# Studio 3.4.1 — Precision Forging

Incremental refinement of the Studio 3.4 Forging patch. Apply on top of
Studio 3.4 (and its preceding Studio 3.1–3.3 and starfield updates). No
dependency, package-lock, database, environment or external asset changes.

## Installation

1. Stop Next.js and back up or commit local modifications.
2. From the project root, extract the archive with `unzip -o /path/to/downloaded-patch.zip`.
3. Run `npm run typecheck` and `npm run build`.
4. Start the dev server with `npm run dev`.

The archive intentionally replaces the following existing source files. Compare
against your local edits first if your source has diverged:

- `src/experiences/home/HomeExperience.tsx`
- `src/experiences/home/HomeCanvas.tsx`
- `src/experiences/home/CinematicObjects.tsx`
- `src/experiences/home/forging.css`
- `src/three/studio/ForgingScene.tsx`
- `src/three/studio/forgeContours.json`
- `tools/generate-forging-contours.py`

The new file `src/three/studio/forgeChoreography.ts` centralizes the scroll
milestones used by the canvas and headline.

## Experience

Scroll progresses through convergence, materialization, mechanical assembly,
ignition and stabilization. The chapter-space coordinate is homepage
ScrollTrigger progress multiplied by five. Fragments materialize between .53
and .73, assemble from .63 to .91, and lock at .92. At the lock threshold the
fourteen separate fragment meshes are exchanged for nine continuous component
meshes: the main ribbon is one uncut mesh and the eight separate circuit
elements remain distinct. This removes the artificial interior seam faces.
The ignition sweep crosses the brand from left to right; the assembled emblem
then remains visible through the hold, until its fade begins at 1.34. Scroll
backwards to undo these phases. Ambient orbit and slight idle tilt are
time-based, but the assembly itself is scroll-deterministic.

The shared cloud approaches the logo, shrinks and becomes nearly transparent
while The Forging is active; it returns before the next scene. Genesis's initial
particle settings, pointer interaction, global stylesheet and reactor asset
remain unchanged. Sparse local stars provide a calm background. All geometry
is generated from the existing transparent brand PNG, using more aggressively
simplified and rounded continuous contours, with texture colors preserved.
A local reflection probe affects only the Forging materials. A shader-driven
optical ignition sweep is not a literal physical circuit simulation. The
headline's opacity and slight rise are driven by the same scroll timeline.
No extra scroll pin or render loop is introduced.

Manual visual pause, reduced motion, and the existing caught-canvas-error
fallback still show the static logo and fully readable heading. Services and
next-chapter links remain unchanged.

## Development

The generator is optional and is not invoked by the web app; its checked-in
JSON includes both fragment and continuous shapes. If the brand PNG changes,
run `python3 tools/generate-forging-contours.py` (Pillow needed only for
regeneration). The original low-resolution logo asset limits perfect contour
and texture fidelity, so the vectorized 3D silhouette is an approximation.

## Verification

- TypeScript check and Next.js 15.5.29 production build completed.
- Pure timeline assertions checked lock, hold, ignition, particle absorption,
  restoration and forward/reverse determinism.
- Extrusion validation checked the finite vertex, UV and normal attributes for
  14 fragment meshes and nine continuous meshes.
- Desktop and 390px software-WebGL Chromium checks include Genesis, materialization,
  ignition, lock, reverse scroll, services link, pause and reduced-motion fallback.
- Actual GPU frame rate and rendering on the user's local machine have not been
  measured. Review the completed lock by slowly scrolling through chapter 02.
