# Studio 11.1 — Talent Gateway / Open Positions

Incremental patch for Studio 11.0. Extract into the project root. No dependency changes or database migrations.

- /careers/open-positions: recruitment status, search and filters, separate openings and role exploration views.
- /careers/open-positions/role-profiles/[slug]: six statically generated illustrative engineering profiles, technical scope, capabilities, portfolio evidence, exercises and plain-text downloads.
- Profiles are educational, not job advertisements, employment criteria or promises. No real vacancies have been supplied. Hero art is a concept illustration. No applicant data is collected here.
- Global search and both sitemaps include the six detail routes.
- The general career inquiry links reuse the previous Careers feature; they are not application forms.

## Publishing actual openings

Only the owner should populate src/experiences/careers/vacancies.ts with verified records of type Vacancy. Supply all fields, responsibilities and requirements, an authorized HTTPS application URL verified by the owner, and set approved=true and status="published" only after review. Keep drafts and closed jobs unpublished. Rebuild/redeploy after changes. The validation checks basic field presence and URL structure, not the legitimacy of an external destination. No ATS, authenticated editor, CV intake, or live recruitment feed is included.

## Validation

```bash
npm run typecheck
npm run build
node tools/verify-positions-111.mjs
npm run start
# In another terminal:
node tools/verify-positions-111.mjs http://localhost:3000
```
