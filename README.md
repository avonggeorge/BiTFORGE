# BiTFORGE platform

Implementation baseline: 81 explicit core page routes, shared responsive templates, procedural WebGL, GSAP reveal, Motion integration, search and local BitAI navigation, inquiry persistence.

## Local setup
1. Install Node 22 and Docker.
2. Copy `.env.example` to `.env` and replace RATE_LIMIT_SECRET.
3. Run `docker compose up -d`, `npm install`, `npm run db:push`, `npm run dev`.
4. Open http://localhost:3000.
5. Run `npm run typecheck` and `npm run build` before deployment.

## Release blockers
This is an implementation baseline, not a verified production release. Dependencies were not installed or compiled in the authoring environment. The approved blueprint contains 81 core routes (70 subpages plus 11 roots). Shared procedural scenes are not bespoke final 3D environments; homepage stages are content sections, not the final logo morph or city simulation. CMS, admin/auth, dynamic publication routes, LLM retrieval, full database domains, persistent canvas, final assets, Lenis and advanced animation remain unimplemented. Contact details, legal notices, investor and product information require approval. Configure a trusted reverse proxy that overwrites forwarded headers, production secrets, database migrations, backups and abuse protection before enabling public forms. Docker credentials are local only.
