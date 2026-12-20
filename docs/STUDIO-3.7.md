# BiTFORGE Studio 3.7 — The Future / Tomorrow Engine

Apply this incremental patch to Studio 3.6 (The Ecosystem). It does not
replace the project and requires no new dependencies, database changes,
environment changes or npm installation.

## Install

Back up your working tree and stop Next.js. Extract from the project root:

```bash
unzip -o /path/to/bitforge-studio-3.7-future-patch.zip
npm run typecheck
npm run build
npm run dev
```

Visit http://localhost:3000/#forge-5 or scroll down from The Ecosystem.

## Manifest

Replaced:
- src/experiences/home/HomeExperience.tsx — future chapter headline, copy,
  accessible perspective buttons, selected perspective detail and links;
  static illustration and shared focus ref.
- src/experiences/home/HomeCanvas.tsx — pass focus to the scene, attenuate
  shared morph particles only during chapter 05.
- src/experiences/home/CinematicObjects.tsx — replace the city placeholder,
  prime the new scene shortly before entering it, gate the final portal.

Added:
- src/experiences/home/future.css — scoped scene 05 palette, copy, responsive
  layout and accessible controls.
- src/three/studio/FutureScene.tsx — original procedural 3D city with
  architectural tower tiers, skybridges, glowing facades, transit network,
  solar panels, landscaped areas, technology beacons and local starfield.
- src/three/studio/futureChoreography.ts — deterministic scroll phases and
  technology perspective configuration.
- public/models/future/future-static.png — transparent 800px original
  Blender render of the conceptual city for the static experience.
- docs/STUDIO-3.7.md — this document.

The individual scene and choreography source for chapters 01–04, and their
scoped CSS, remain unchanged from Studio 3.6.

## Creative concept

Engineering tomorrow. Technology is presented as a vision of how intelligent
systems, connected cities and resilient infrastructure can work together.
The miniature city is conceptual, not an actual development, live digital
twin, or claim of deployed infrastructure.

The desktop city appears on the right opposite the editorial headline;
the mobile version places the visual above the content. A violet, cool
blue and amber palette differentiates it from the blue/teal globe. Towers
assemble in a staggered sequence; routes illuminate, autonomous transport
pods move and signals react to pointer position. Three accessible
perspective buttons change emphasized beacons, city viewing angle and
contextual copy, with real links to existing technology/solutions routes.

- Intelligent systems: central spire and intelligence beacon, AI technology.
- Connected cities: transit track and mobility beacon, smart cities.
- Resilient infrastructure: energy district and its beacon, modernization.

When visuals are paused or motion preference is reduced, the static city
stays fixed while the three buttons still reveal explanatory text and links.

## Choreography

The existing common canvas uses normalized scroll progress times five.
- 3.14: mount city geometry in advance.
- 3.47–3.73: city enters as the geographic globe leaves.
- 3.49–3.70: platform forms.
- 3.56–3.908: staggered tower growth; shared cloud fades through 3.82.
- 3.74–3.98: energy, bridges, signals, solar district and text resolve.
- 3.98–4.30: hold full scene; pointer position, ambient motion and
  user-selected perspective affect the view.
- 4.30–4.59: exit toward the existing final chapter portal; the portal is
  gated between 4.44 and 4.68.

The same phase functions support forward and reverse scroll; ambient
animation time is not literally rewound. Towers, roof trims, masts,
transport pods, lights, landscaping and signal particles use instanced
meshes. Procedural facades compute their windows in a shader. The scene
uses lower particle/vehicle counts on phones and one shared WebGL canvas.

## Review checklist

1. Open #forge-5 and confirm the complete city is in frame and copy is clear.
2. Scroll slowly from chapter 04 and back through the transition.
3. Select all three technology perspectives; confirm the beacons, view,
   contextual descriptions and Learn more links respond.
4. Confirm pointer interaction, all chapter links, manual pause,
   and prefers-reduced-motion mode.
5. Confirm desktop and mobile layout and the next chapter anchor.
6. Run typecheck and a production build before deploying.

This patch is based on the recovered Studio 3.6 codebase, not directly on
your local working tree. The local browser binary was not available in
the development environment, so the full interactive WebGL/browser layout
could not be visually verified here. The two custom shader programs were
compiled and linked separately against GLES 3, and the static city render
was inspected. Please perform the browser checks above before deployment.
