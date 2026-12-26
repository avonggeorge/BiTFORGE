# BiTFORGE Studio 9.2 — Our Story

Route: /company/our-story

Apply over Studio 9.1 by extracting the patch at the project root. No dependencies, environment files, configuration or previously completed pages are modified.

## Experience
- Cinematic precision-fabrication concept image, optimized as WebP.
- Four editorial chapters inspired by the user's network engineering, IT operations and software engineering background.
- Sticky chapter navigation with scroll-aware active anchor on larger screens, compact two-column chapter index on smaller screens.
- Explanation of the name BIT + FORGE, proposed brand narrative and 2036 aspirations.
- Company and existing service links.
- No unverified dates, customers, milestones or company achievements. The artwork is conceptual, not a photograph of an actual BiTFORGE facility.

## Files
- src/app/(marketing)/company/our-story/page.tsx
- src/experiences/company/story/StoryChapters.tsx
- src/experiences/company/story/story.ts
- src/experiences/company/story/story.css
- public/company/story.webp
- tools/verify-story-92.mjs
- docs/STUDIO-9.2-STORY.md

## Local validation
```bash
npm run typecheck
npm run build
npm run dev
# Separate terminal
node tools/verify-story-92.mjs http://localhost:3000
```
Open http://localhost:3000/company/our-story, navigate through all four chapters, test the scroll-aware indicator and company links at desktop and mobile widths.

Next: Studio 9.3 — Mission & Vision.
