# Studio 11.0 — Careers overview

Extract the patch into the existing BiTFORGE project root. No npm package changes or database migrations are required.

- /careers — original future workplace concept artwork, career pathway explorer, six Careers destination links, working principles and a general career inquiry form.
- Select one of six technical disciplines and one of three career stages to obtain 18 distinct self-guided portfolio preparation plans.
- Preparation downloads are generated locally as plain-text files with explicit non-recruitment disclosure. Choices do not leave the browser.
- The hero and discipline artworks are illustrations; the page does not make claims about current employee headcount, office premises, confirmed training programmes, compensation or employment benefits.
- No verified vacancies are published. Other Careers pages remain on their existing routes for the next development phases.
- The form is a general inquiry, not an application or CV upload. It reuses the existing /api/v1/contact endpoint and category "Career inquiry". Live operation needs the existing backend configuration and an approved production privacy notice. No real submissions were made in tests.

Validation:
```bash
npm run typecheck
npm run build
node tools/verify-careers-110.mjs
npm run start
# In another terminal:
node tools/verify-careers-110.mjs http://localhost:3000
```
