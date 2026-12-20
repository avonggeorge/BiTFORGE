# BiTFORGE Studio 3.5.1 — Intelligence Nexus

This is a small incremental Chapter 03 visual refinement for the approved Studio
3.5 Reveal patch. It is not a complete Next.js project. It preserves Studio
3.4.1 Precision Forging, Digital Genesis, the shared HomeCanvas, the scene
controller, chapter navigation, copy, capability links, and the existing
scroll timeline. There are no new npm packages, external asset requests,
environment variables, API or database changes.

## Install

Stop the development server, then back up or commit local changes. From the
project root extract the patch, overwriting its two source files:

```bash
unzip -o /path/to/bitforge-studio-3.5.1-nexus-patch.zip
npm run typecheck
npm run build
npm run dev
```

Visit `http://localhost:3000/#forge-3` or scroll through the earlier chapters.

## File manifest

Replaces:
- `src/three/studio/RevealScene.tsx` — the original board is replaced with the
  open orbital architecture, six modeled systems, crystalline reactor, energy
  fabric, pointer tilt and local interactive atmosphere.
- `src/experiences/home/reveal.css` — chapter-only atmosphere, art positioning,
  and a motion-free approximation of the Nexus.

Adds:
- `docs/STUDIO-3.5.1.md`

Review local edits to these files before extraction. No changes were made to
other tracked source files.

## Creative direction

The six systems are independent, three-dimensional, and float at varying
depths; the common rectangular backing board has been removed.

- Cyan network switches: stacked chassis, recessed ports, contacts, status LEDs.
- Violet software terminal: layered glass panels and stylized syntax.
- Emerald IT operations: individually rotating cogwheels on an assembly.
- Blue cloud server stack: separated rack units, vents, rails, and indicators.
- Amber security: layered shield, mechanical lock and orbital protective field.
- Magenta AI: a rotating spherical neural lattice of nodes and connections.

The central gyroscopic reactor features faceted animated energy veins,
independently rotating rings, metallic ticks, and an orbital framework.
Each colored flow is generated from three strands and moving light packets.
It follows the corresponding module's current position, including its lift on
hover or keyboard focus. The six service links retain their existing routes.
No live network telemetry or executable software is depicted: hardware, code
and data flows are symbolic procedural geometry.

## Motion architecture

The previous shared timeline is retained: the open frame forms from 1.52,
the reactor from 1.57, modules enter in a staggered sequence from 1.64, and
connections energize from 1.72. The fully assembled Nexus holds from 1.96
through 2.32 in chapter-space (homepage progress * 5), then exits by 2.53.
Forward and backward scrolling use the same phase functions. Idle motion,
pulse travel, and focus damping are based on elapsed time, so they are not
rewound literally. Modules can enter from outside the composition while
assembling; the settled composition uses viewport-dependent sizing.

No additional canvas, render loop or scroll pin has been introduced. The
existing on-approach priming behavior remains. Repeated details use instancing;
energy paths update preallocated dynamic buffers, and mobile reduces orbit
ticks, network nodes, particles and strand subdivision. Scene materials and
custom geometry are disposed when the scene is unmounted. The HTML service links
and visual pause control remain accessible, and the static fallback uses an
orbital diagram instead of the old board.

## Local review

1. Scroll from the locked BiTFORGE emblem to Chapter 03 and back.
2. Hover over each capability and then navigate via keyboard with Tab; verify
   the matching model lifts and brightens and its connection follows it.
3. Review the assembled scene on desktop and mobile.
4. Toggle Pause visuals and try the operating system's reduced-motion setting.
5. Verify all service links, and run typecheck and build before deployment.

This update is based on the Studio 3.5 source recovered in the development
workspace, not directly on the user's local working tree. GPU rendering and
performance can differ from the software-WebGL browser used for testing.
