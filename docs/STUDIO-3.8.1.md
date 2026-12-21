# Studio 3.8.1 — Finale polish

Apply over Studio 3.8 (The Infinite Forge), at the project root.
This is a focused patch, not a replacement application.

## Changes
- Replaced discontinuous angular colour interpolation in the invitation
  halo with continuous direction-based gradients. This removes the
  horizontal seam visible on the left of the vortex.
- Slightly reduced halo opacity for cleaner separation from the orbit
  ribbons and the original BiTFORGE emblem.
- Increased desktop bottom padding in chapter six to lift the closing
  actions away from the viewport edge. Mobile and reduced-motion
  overrides are unchanged.
- Preserved the other chapters, original logo geometry, transitions,
  links and dependencies.

## Verify
```bash
npm run typecheck
npm run build
npm run dev
```
Open http://localhost:3000/#forge-6. Review the halo from both directions
of scroll, verify both buttons, and check desktop and mobile layout.

Optional geometry check: `node tools/verify-invitation-38.mjs`.
Optional shader pixel regression (Linux with Mesa EGL/GLES libraries):
`python3 tools/verify-invitation-halo-381.py`.

The actual GPU shader rendered by Mesa reduced the maximum adjacent
pixel channel difference at the original seam from 39/255 to 1/255.
A browser review on your machine is still needed for layout and
animation on its specific GPU.
