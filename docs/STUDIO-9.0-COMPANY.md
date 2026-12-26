# BiTFORGE Studio 9.0 — Company
Route: /company

This incremental patch assumes Studio 8.8 is installed. Extract at the project root, replacing matching files. It does not contain dependencies, build artifacts, environment files or unrelated source.

## Experience
- Editorial, human-centered corporate overview; dark ink, pale cyan, original conceptual studio artwork.
- Interactive Connect / Build / Operate discipline selector, with existing service destinations.
- Purpose, engineering principles and seven company directory links.
- Contact and service calls to action; keyboard-visible focus and reduced-motion support.
- The artwork is a concept illustration, not a photograph of BiTFORGE's facilities. Copy describes intended principles and direction, not verified staff, clients, offices or achievements. Existing company subpages are linked but not redesigned by this patch.

## Exact files
- src/app/(marketing)/company/page.tsx
- src/experiences/company/company.ts
- src/experiences/company/EngineeringFocus.tsx
- src/experiences/company/company.css
- public/company/overview.webp
- tools/verify-company-90.mjs
- docs/STUDIO-9.0-COMPANY.md

## Local verification
```bash
npm run typecheck
npm run build
npm run dev
# separate terminal
node tools/verify-company-90.mjs http://localhost:3000
```
Open http://localhost:3000/company. Test each discipline and link at desktop and mobile sizes.

Next: Studio 9.1 — About BiTFORGE.
