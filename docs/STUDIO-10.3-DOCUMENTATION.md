# BiTFORGE Studio 10.3 — Documentation
Route: /resources/documentation

Extract into the existing Studio 10.2 project root, replacing matching files.

## Experience
- A developer documentation portal with six searchable guides: quickstart, platform architecture, health and contact endpoint references, deployment readiness, and integration/reliability.
- Interactive guide navigation with shareable guide hashes, copyable code and related destinations.
- A functional architecture schematic representing the current website's two implemented route handlers rather than decorative Wi-Fi imagery.
- Live same-origin GET /api/health with cancellation, timeout and actual HTTP response.
- Local-only POST /api/v1/contact simulation with editable JSON, five presets, selectable condition, response/status output and documented limits. The simulator never submits contact data or writes to a database.
- The contact model mirrors the current route's validation and processing order, including its 503 response for malformed JSON. Real persistence and rate limits are modeled, not exercised from this portal.
- The health endpoint only indicates basic route responsiveness; it does not check database or Redis readiness.
- Product integration and future reliability improvements are described as recommendations, not implemented or available APIs.
- No new dependencies, API changes, external requests or database changes.

## Verification
```bash
npm run typecheck
npm run build
npm run dev
# separate terminal
node tools/verify-documentation-103.mjs http://localhost:3000
```

Test guide filtering, reference selection, copy controls, the live health check, and the mock contact requests. The verification script compares the simulator against the existing handler with mocked rate-limit and database dependencies, never a real POST.

Next: Studio 10.4 — White Papers.
