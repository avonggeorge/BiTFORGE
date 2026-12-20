# BiTFORGE Studio 3.5 — The Reveal / Intelligence Core

Incremental homepage patch for the approved Studio 3.4.1 Precision Forging
edition. Apply on top of that edition, not a clean starter project.
No new dependencies, database changes, environment variables, or asset downloads.

## Install

Stop the development server and back up or commit local modifications. From the
project root:

```bash
unzip -o /path/to/bitforge-studio-3.5-reveal-patch.zip
npm run typecheck
npm run build
npm run dev
```

Open the homepage and scroll from The Forging to The Reveal, or go to
`http://localhost:3000/#forge-3`.

## File manifest

Replaced:
- `src/experiences/home/HomeExperience.tsx`
- `src/experiences/home/HomeCanvas.tsx`
- `src/experiences/home/CinematicObjects.tsx`

Added:
- `src/experiences/home/reveal.css`
- `src/three/studio/RevealScene.tsx`
- `src/three/studio/revealChoreography.ts`
- `docs/STUDIO-3.5.md`

Compare the replaced files with local edits before extraction. All other existing
files are left intact, including the approved Forging geometry/contours/timeline,
Industrial Genesis component, and global stylesheet.

## Scene architecture

Chapter 03 is now a floating layered circuit board. A crystalline core powers
six color-coded engineering modules, each represented with its own procedural
3D model, central chip pins, routed data paths and animated light pulses.
Modules react to the corresponding service link's hover or keyboard focus.
The surrounding stars and slight pointer-responsive tilt preserve a cinematic,
interactive feel without creating a second WebGL canvas.

| Capability | Visual | Existing route |
| --- | --- | --- |
| Network infrastructure | Cyan network switch | /services/enterprise-systems |
| Software engineering | Violet terminal | /services/software-engineering |
| IT operations | Emerald gears | /services/managed-services |
| Cloud computing | Blue server stack | /services/cloud-infrastructure |
| Cybersecurity | Amber shield and lock | /services/cybersecurity |
| Artificial intelligence | Magenta neural lattice | /services/artificial-intelligence |

## Scroll choreography

Chapter-space position is homepage scroll progress multiplied by five.

- 1.12: prime the Reveal component, avoiding geometry creation at Genesis load.
- 1.50–1.78: the previous emblem gives way to a dramatic floating board.
- 1.57–1.82: the intelligence core forms.
- 1.64–1.955: the six colored capability modules arrive in a staggered sequence.
- 1.72–1.96: the data fabric connects and energizes; the copy resolves.
- 1.96–2.32: hold the complete architecture for reading and interaction.
- 2.32–2.53: dissolve the core toward the next chapter.

Assembly is deterministic and reversible by scroll position, not by timers;
only ambient motion and data pulse travel are based on elapsed time. The shared
morph cloud attenuates through the Reveal and returns for subsequent scenes.
The particle-to-board handoff is a coordinated visual effect rather than actual
particle materialization or a physical simulation. The modules and pulses are
symbolic illustrations, not live infrastructure measurements.

## Responsive and accessible behavior

The scene sits on the right of the copy on desktop; on narrow screens, it
sits above the headline. Actual HTML links provide accessible keyboard
navigation and matching focus cues. The visual pause control, reduced-motion
preference, and existing caught-canvas-error boundary show a lightweight static
board while retaining the service links. No new animation pin, WebGL canvas or
independent render loop is required.

## Review checklist

- Scroll forward from the stabilized Forging emblem, then slowly back through
  the assembly.
- At chapter 03, hover Network infrastructure, Cybersecurity and the other links.
- Use Tab to focus service links and verify the matching module responds.
- On mobile, check the board, headline and links at 390px.
- Toggle Pause visuals and check that the static board and links remain.
- Validate production build before deploying.

Verified in the recovered project with TypeScript, a Next.js 15.5.29 production
build, deterministic timeline assertions, and headless Chromium with software
WebGL (desktop and mobile, reverse scroll, navigation, pause and reduced motion).
Actual GPU performance, local browser differences and any local changes that
were not present in the recovered project still need review.
