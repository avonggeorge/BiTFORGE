# BiTFORGE Studio 3.6 — The Ecosystem / Connected World

Incremental update for the approved Studio 3.5.1 Intelligence Nexus edition.
Apply after Studio 3.5.1, not to a clean starter project. Earlier chapter
artwork, model geometry and choreography files are unchanged. No package,
lockfile, database, API or environment changes are needed.

## Installation

Stop Next.js and back up any local source edits. From the project root,
extract this archive and run:

```bash
unzip -o /path/to/bitforge-studio-3.6-connected-world-patch.zip
npm run typecheck
npm run build
npm run dev
```

Visit `http://localhost:3000/#forge-4`, or scroll from chapter 03.

## Manifest

Replaced:
- `src/experiences/home/HomeExperience.tsx` — chapter 04 copy, view buttons,
  links and static artwork; shared ref and synchronized copy opacity.
- `src/experiences/home/HomeCanvas.tsx` — chapter 04 particle attenuation and
  the globe view ref. Genesis, Forging and the Reveal retain their phases.
- `src/experiences/home/CinematicObjects.tsx` — lazy-primed globe replaces
  the previous ecosystem placeholder, and gates the next chapter's entrance.

Added:
- `src/experiences/home/ecosystem.css` — chapter 04-only colors, composition,
  responsive layout, controls and static fallback.
- `src/three/studio/EcosystemScene.tsx` — geographic globe, network routes,
  pulses, orbiting satellites, Abuja marker, atmosphere and stars.
- `src/three/studio/ecosystemChoreography.ts` — pure chapter-space timeline.
- `public/models/ecosystem/earth-mask.png` — local 2048x1024 geographic
  RGB data texture (land, Nigeria, boundaries).
- `public/models/ecosystem/earth-static.png` — original static orbital globe
  rendered from the same geographic data for motion-off and reduced-motion.
- `docs/STUDIO-3.6.md` — this document.

## Creative architecture

The six systems of The Reveal give way to a navy and teal Earth with a
dotted surface, geographic coastlines, fine boundaries, latitude/longitude
grid, luminous atmospheric rim and highlighted Nigeria. Abuja is the
symbolic origin of twelve illustrative arcs to regional and global cities.
The colored paths follow great circles and rise off the surface; instanced
light packets travel along them. Two procedural satellites orbit with their
solar panels, imperfect rings and accompanying stars.

Default Africa focus holds the continent in view with gentle sway and
pointer-responsive tilt. Rotate globe enables continuous autonomous rotation;
Africa focus smoothly returns to the Nigeria-centered orientation using
the shortest wrapped angular distance. The controls are HTML buttons with
aria-pressed state, hidden when the visual is paused or reduced motion is
requested. Explore our solutions links to the existing /solutions route,
and Next chapter targets #forge-5. The globe and connections are decorative
and illustrative, not a commercial network diagram, real-time data, satellite
coverage or a claim of installations in the cities shown.

## Choreography

Chapter-space equals normalized homepage scroll progress multiplied by five.
- 2.18: prime the globe component using its own Suspense boundary.
- 2.48–2.81: the orbital globe forms during the Reveal exit; the shared cloud
  tapers and the local atmosphere takes over.
- 2.62–2.929: geographically anchored routes and their nodes illuminate in a
  staggered sequence, with animated light packets.
- 2.65–2.96: orbital structures and satellites emerge and the copy resolves.
- 2.96–3.30: complete, interactive globe holds.
- 3.30–3.58: the globe dissolves toward the next scene; the later chapter
  placeholder begins appearing from 3.43 and is fully weighted at 3.65.

Forward and reverse scrolling use the same pure phase calculations. Ambient
rotation, packet motion, satellite position and star twinkle use elapsed time,
rather than being rewound literally. Geometry is procedural; no external map
service or font request is required at runtime. The scene uses a reduced
segment count on mobile, instancing for markers and packet particles, and
the existing single shared WebGL canvas and render loop.

## Geographic asset credit

Made with Natural Earth. Free vector and raster map data at
https://www.naturalearthdata.com/ (public domain;
https://www.naturalearthdata.com/about/terms-of-use/).
The texture is derived from the World Atlas 2.0.2 redistribution of
Natural Earth 4.1.0 at 1:110 million scale, using countries-110m.json
(https://www.npmjs.com/package/world-atlas). Land polygons and country
boundaries were rasterized in an equirectangular projection, with Nigeria
separated in its own channel. The static artwork combines an orthographic
projection of that mask with original arcs and orbital ornamentation.
This artistic map uses generalized, dated boundaries and approximate city
coordinates; it is not intended for navigation or political/legal reference.

## Review

- Slowly scroll from the assembled Intelligence Nexus into the globe,
  then reverse the scroll.
- Check Nigeria on the visible hemisphere and the Abuja callout.
- Select Rotate globe and Africa focus; check return to the original view.
- Verify pointer response, mobile size, pause button and reduced motion.
- Verify the /solutions link and next-chapter link.
- Run typecheck and production build before deploying.

This patch was developed against the recovered Studio 3.5.1 workspace rather
than directly editing the user's local working tree. Software WebGL rendering
is not a measurement of the user's physical GPU or browser frame rate.
