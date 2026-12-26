# BiTFORGE Studio 9.6 — Partnerships

Route: /company/partnerships

Extract the patch at project root on top of Studio 9.5. No existing dependency, environment file, configuration or prior completed route is replaced.

## Experience
- Original concept artwork with a connected research and engineering campus.
- Five prospective collaboration categories: technology providers, delivery and integration, research and education, enterprise and institutions, innovation ecosystems.
- Interactive category selection updates opportunities, discussion considerations, related route and a copyable inquiry outline.
- Copy uses browser clipboard with a manual-selection fallback. The outline is local, does not store personal data, does not auto-fill the existing inquiry form, and is never submitted automatically.
- Proposed collaboration process and shared 2036 ambition.
- No implied active alliances, vendor endorsements, signed agreements or company facilities. Existing partnership-inquiry route and API are unchanged; submission delivery is not tested by this patch.

## Files
- src/app/(marketing)/company/partnerships/page.tsx
- src/experiences/company/partners/PartnershipExplorer.tsx
- src/experiences/company/partners/partners.ts
- src/experiences/company/partners/partners.css
- public/company/partnerships.webp
- tools/verify-partnerships-96.mjs
- docs/STUDIO-9.6-PARTNERSHIPS.md

## Local verification
```bash
npm run typecheck
npm run build
npm run dev
# Separate terminal
node tools/verify-partnerships-96.mjs http://localhost:3000
```
Open http://localhost:3000/company/partnerships, select each category, review the outline, test copying it, and open the existing partnership inquiry form.

Next: Studio 9.7 — Global Presence.
