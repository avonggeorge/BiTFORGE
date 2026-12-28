# Studio 11.3 — The DNA of BiTFORGE

Incremental patch for Studio 11.2; extract at project root. No new dependencies or database migrations.

- /careers/culture: editorial concept artwork, six proposed working principles, collaboration cycle, and a four-scenario engineering decision lab.
- Each scenario offers three choices, each with distinct reflective feedback and consideration. This is not an employment test, score or formal company policy.
- Review progress is derived from choices made. The visitor may revisit or change answers and download a text record with feedback, suggested approach and practice. Reset clears all choices. Progress is React state for the current page session; no persistence, backend submission, applicant tracking or collection of personal information.
- The workplace and artwork are aspirational concepts, not claims about actual staff or employment arrangements.
- Existing company values, mission, career routes, search and sitemaps remain intact. New content updated in the shared directory.

Validation:
```bash
npm run typecheck
npm run build
node tools/verify-culture-113.mjs
npm run start
# In another terminal:
node tools/verify-culture-113.mjs http://localhost:3000
```
