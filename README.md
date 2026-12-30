# BiTFORGE Studio
Consolidated source and production-readiness baseline for the BiTFORGE platform. Includes the six cinematic homepage chapters, Explore directory, dedicated service, solution, product, technology, industry, company, resource, career, investor and contact experiences. Product demos and future scenarios are illustrative, not evidence of currently deployed capabilities. BitAI is a local navigation assistant, not a connected LLM.

## Local setup
Use Node.js 22 LTS and npm from the repository root. Preserve your existing environment file and database backups.
```bash
test -f .env || cp .env.example .env
npm ci
npm run typecheck
npm run verify:release
npm run build
npm run dev
```
Open http://localhost:3000. Stop dev before using npm run start to test the production build. Visuals are independent of database services.

## Backend setup (Studio 14.1)
Preserve the existing .env and database volume. Contact intake remains disabled by default. For new empty development databases:
```bash
docker compose up -d db redis
npm run db:generate
npm run db:migrate
npm run db:status
npm run verify:backend
```
Configure .env with local DB/Redis URLs and a unique rate-limit secret. Check /api/ready before enabling intake in a local-only test. An inquiry reference confirms that PostgreSQL saved the inquiry and its notification event. Delivery and replies are separate. If the database was populated using db:push in Studio 14.0, use the checked baseline procedure in docs/STUDIO-14.1-BACKEND.md, not db:push or reset. The same guide describes live integration tests and the optional notification webhook worker; the worker remains off by default. Studio account administration is documented below. Configure an authorized receiver before enabling notification delivery.

## BiTFORGE Command Centre (Studio 14.3)

The Command Centre starts at /studio. Studio authentication is disabled by default. See the [Command Centre guide](docs/STUDIO-14.3-COMMAND-CENTRE.md) for routes, permissions, and verification. After reviewing the additive migration, configure the exact HTTPS origin and a separate authentication secret. Use the local provisioning command to create the first super administrator. See [Studio authentication and access control](docs/STUDIO-14.2-AUTHENTICATION.md) for role permissions, activation, disposable tests, and rollback.

## Deployment checklist
- Confirm actual company details, service availability, investor disclosures, and privacy/legal texts. Confirm the official HTTPS domain.
- Set SITE_URL to the HTTPS origin and SITE_INDEXABLE=true **before building**, only for reviewed public deployment. Staging is noindex and robots-disallowed by default; robots directives are not authentication.
- Provision PostgreSQL and Redis with TLS, private network access, unique secrets, backups, monitoring and reviewed migrations. Use a controlled ingress with body limits, request deadlines and abuse protection.
- For per-IP rate limiting, overwrite X-Forwarded-For with exactly one validated client IP at trusted ingress, prevent direct access to the app, and set TRUST_PROXY_HEADERS=true. Otherwise a conservative shared bucket limits the entire endpoint. Visits must not be mistaken for unique clients.
- Configure CONTACT_INQUIRIES_ENABLED=true only after end-to-end persistence testing and approval. Add operator authentication, secure inquiry handling, data retention, and incident response before public intake.
- Re-run npm audit; do not blindly use --force. The current release still has unresolved dependency advisories. Do not deploy until triaged and remediated. Add and test a suitable CSP at ingress rather than deploying an unverified policy that breaks WebGL/Next.
- Run browser, accessibility and device testing on target hardware; validate WebGL fallback, pause and reduced motion, navigation and form feedback. /api/health is liveness only; /api/ready verifies database and Redis responsiveness, not complete release readiness.
- See docs/STUDIO-14.1-BACKEND.md for verification, migration and rollback procedures.

## Verification
npm run verify:release checks contact request behavior and indexing with injected dependencies (not live storage). With a staging production build running locally and contact disabled:
```bash
node tools/verify-http-140.mjs http://localhost:3000
node tools/verify-navigation-40.mjs http://localhost:3000
```
Historical page-specific verification scripts are available in tools/.
