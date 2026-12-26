# BiTFORGE Studio 9.5 — Leadership

Route: /company/leadership

Apply over Studio 9.4 at the project root. No dependencies, configuration, environment files or prior completed pages are replaced.

## Experience
- Cinematic original concept image of a strategic planning room.
- Draft profile of George Avong based on his stated network engineering, software engineering and IT operations background. Uses initials, not a fabricated portrait or unconfirmed corporate title. Review and approve public-facing name and biography before publishing.
- Five proposed leadership responsibilities, with interactive detail and three accountabilities for each.
- 2036 leadership principles and links to values, learning and mission.
- Responsive keyboard-operable buttons with pressed states, live updates and reduced-motion support.
- No claim of existing executive appointments, departments, company facilities, or staff. The separate /leadership-message route is unchanged.

## Files
- src/app/(marketing)/company/leadership/page.tsx
- src/experiences/company/leadership/LeadershipModel.tsx
- src/experiences/company/leadership/model.ts
- src/experiences/company/leadership/leadership.css
- public/company/leadership.webp
- tools/verify-leadership-95.mjs
- docs/STUDIO-9.5-LEADERSHIP.md

## Local verification
```bash
npm run typecheck
npm run build
npm run dev
# Separate terminal
node tools/verify-leadership-95.mjs http://localhost:3000
```

Open http://localhost:3000/company/leadership. Select the five responsibilities and confirm the detail and pressed state update. Verify responsive layouts and next-page navigation.

Next: Studio 9.6 — Partnerships.
