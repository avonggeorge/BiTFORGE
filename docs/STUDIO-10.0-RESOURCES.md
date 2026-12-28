# BiTFORGE Studio 10.0 — Resources overview

Route: /resources

Extract at the existing project root over Studio 9.7. No previous route, dependency, environment file, database schema or configuration is changed.

## Experience

- New 2036 concept artwork of a futuristic knowledge archive (not an actual BiTFORGE facility).
- Three original, complete in-page short engineering perspectives on resilient infrastructure, intelligent systems and security. Articles expand using native details/summary elements; earlier technology artwork is reused for their thumbnails.
- Seven searchable resource channels with four purpose selections (all, learn, evaluate, connect). Search trims whitespace, is case-insensitive and combines all query terms with the selected purpose. Empty state and reset actions are provided.
- All seven category pages link to existing routes. No publications, event registrations, client outcomes or research results are invented.
- No CMS, subscription backend or new publication database is introduced. Individual resource pages will be developed in later stages.

## Files

- src/app/(marketing)/resources/page.tsx
- src/experiences/resources/ResourceDirectory.tsx
- src/experiences/resources/directory.ts
- src/experiences/resources/resources.css
- public/resources/overview.webp
- tools/verify-resources-100.mjs
- docs/STUDIO-10.0-RESOURCES.md

## Verification

```bash
npm run typecheck
npm run build
npm run dev
# Separate terminal
node tools/verify-resources-100.mjs http://localhost:3000
```

Open http://localhost:3000/resources, expand each briefing, enter search terms, change filters, reset no-result states and confirm the category links.

Next: Studio 10.1 — Blog.
