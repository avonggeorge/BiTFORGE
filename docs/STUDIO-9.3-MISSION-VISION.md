# BiTFORGE Studio 9.3 — Mission & Vision

Route: /company/mission-vision

Apply over Studio 9.2 by extracting the ZIP at the project root. This patch is limited to the new route and supporting files. No dependencies, environment files or earlier pages are replaced.

## Experience
- Centered editorial hero and original concept artwork depicting an aspirational future African innovation district.
- Separate proposed mission and vision statements.
- Interactive planning horizon selector: Today / Toward 2031 / Vision 2036, with specific aspirational priorities and linked existing pages.
- Purpose-in-practice principles and next-page navigation.
- Responsive layout, keyboard focus, pressed states, live updates and reduced-motion support.
- The artwork is not an existing facility or project. The proposed statements and dates are for review and describe ambitions, not commitments or verified achievements.

## Files
- src/app/(marketing)/company/mission-vision/page.tsx
- src/experiences/company/vision/Horizon.tsx
- src/experiences/company/vision/horizons.ts
- src/experiences/company/vision/vision.css
- public/company/mission-vision.webp
- tools/verify-mission-93.mjs
- docs/STUDIO-9.3-MISSION-VISION.md

## Local verification
```bash
npm run typecheck
npm run build
npm run dev
# Separate terminal
node tools/verify-mission-93.mjs http://localhost:3000
```

Open http://localhost:3000/company/mission-vision and select each planning horizon. Confirm the headline, priorities, linked page and pressed state change. Check mobile and keyboard navigation.

Next: Studio 9.4 — Our Values.
