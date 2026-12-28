# Studio 11.2 — Future Engineers Program

Incremental patch for Studio 11.1; extract at project root. No package changes or database migrations.

- /careers/internship: original future-workplace illustration, proposed program status, learning philosophy, engineering lab, FAQs, and career inquiry.
- Six distinct tracks each contain four suggested milestones (Explore, Prototype, Verify, Present) and portfolio evidence.
- Independent track completion is self-assessed and kept in React state for the current page session only. Nothing is stored on a server or submitted. Refreshing or leaving the page resets this state; the user can export a text plan including current progress.
- Lab examples use authorized environments and non-sensitive or synthetic data.
- Formal program details, compensation, admission, mentorship, and certification are not approved or promised. No internship application, applicant tracking system, or CV intake is implemented.
- General inquiries go to the existing Careers page; employment opportunities go to Open Positions.
- Future actual enrollment requires owner-approved dates, eligibility, location, terms, privacy and an authorized application destination; this conceptual page does not implement those arrangements.

Validation:
```bash
npm run typecheck
npm run build
node tools/verify-internship-112.mjs
npm run start
# In another terminal:
node tools/verify-internship-112.mjs http://localhost:3000
```
