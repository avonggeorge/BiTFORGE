# Studio 3.4 — The Forging

## Scope
This incremental patch was developed against Studio 3.1 source, with the Studio
3.2, Studio 3.3 and Studio Starfield patches applied in that order. It does not
include the base project or previous patches. The approved Digital Genesis
scene, its GLB assets, HomeCanvas particle shader and pointer repulsion are
unchanged. Existing later scenes and routes remain in place.

## Installation
Stop the development server. Commit or back up your current work before applying
this patch, particularly:
- src/experiences/home/HomeExperience.tsx
- src/experiences/home/CinematicObjects.tsx

From the project root:
```bash
unzip -o /path/to/bitforge-studio-3.4-forging-patch.zip
npm run typecheck
npm run build
npm run dev
```
No dependency, package lock, database or environment changes are necessary.
Compare the two replacement files first if your local code has diverged.

## Scene behavior
- The brand mark is formed using contour geometry derived from the existing
  transparent public/brand/forge-symbol.png, with brand color sampled from
  that same texture. Six ribbon sections and eight circuit details form the
  assembled mark. This is a raster-derived vector approximation, not an
  original brand SVG or external model.
- Scroll progress controls each piece's translation, rotation and stagger;
  reverse scroll reverses the assembly. The assembled mark has a restrained
  idle tilt, cyan/blue rim lighting and amber sparks at the joins.
- Desktop layout places the mark left and "Technology is forged here" right.
  Mobile retains art above the copy. The new CTA goes to /services, and the
  existing next-chapter anchor remains available.
- Reduced-motion, manually disabled visuals and caught canvas errors display
  the static brand image in this chapter.
- The scene uses the existing canvas and bloom pipeline; no additional render
  loop or external asset is needed. The emitted contour mesh has 2,816 triangles
  total. Mobile uses fewer sparks.
- The generation script is optional; the generated JSON is included. To
  regenerate only after changing the brand asset, use Pillow and run
  python3 tools/generate-forging-contours.py from the project root.

## Review checklist
1. Load the home page. Digital Genesis should look and respond to the cursor
   exactly as before.
2. Scroll slowly into The Forging, then back upward. Verify pieces converge
   and separate in reverse; check the mark fully assembles.
3. Check "Discover our capabilities" and "Next chapter".
4. Check 390px mobile layout, reduced motion and Pause/Enable visuals.
5. Confirm later chapters are still accessible and the browser console is clean.

## Validation
TypeScript and Next.js 15.5.29 production build succeeded (96 static pages
generated). The 14 contour extrusions were checked for finite coordinates and
cap area consistency. This is a visual upgrade, not a dependency/security audit.

A headless Chromium software-WebGL desktop/mobile smoke test verified:
- Genesis renders with the existing chamber and starfield.
- Forward and reverse scroll show the same mechanical piece positions.
- The reactor no longer overlaps The Forging at the chapter handoff.
- The Forging CTA points to /services; manual visual pause shows the fallback.
- 390px mobile has no horizontal overflow; reduced motion uses no canvas.
- No page or console errors reported in the final desktop smoke test.

Actual frame rate and appearance on the user's physical GPU/browser have not
been benchmarked. The low-resolution source PNG limits the texture sharpness;
an original high-resolution transparent mark or SVG could improve this further.
