# BiTFORGE Studio 9.1 — About
Route: /company/about

Apply on top of Studio 9.0. Extract to the project root, overwriting matching files. No dependencies, configuration, environment files or previously completed pages are replaced.

## Experience
- Editorial hero with original conceptual engineering sculpture (WebP).
- Three connected disciplines and links to their existing services.
- Interactive Understand / Design / Deliver / Evolve delivery approach, including proposed deliverables for each stage.
- 2036 aspiration and relevant technology/solution links; not a claim of currently implemented future capabilities.
- Accessible button state, live region, keyboard focus, mobile layout and reduced-motion support.

## Files
- src/app/(marketing)/company/about/page.tsx
- src/experiences/company/about/Approach.tsx
- src/experiences/company/about/stages.ts
- src/experiences/company/about/about.css
- public/company/about.webp
- tools/verify-about-91.mjs
- docs/STUDIO-9.1-ABOUT.md

The `stages.ts` module avoids a case-insensitive file-name collision with
`Approach.tsx` on Windows and keeps the delivery data in a separate module.

## Verification
```bash
npm run typecheck
npm run build
npm run dev
# Separate terminal
node tools/verify-about-91.mjs http://localhost:3000
```
Open http://localhost:3000/company/about. Select each delivery stage, check its associated outputs, and test navigation and mobile layout.

Next: Studio 9.2 — Our Story.
