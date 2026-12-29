# Studio 14.1 — Backend & Database Integration

The active Next.js application includes a readiness route, bounded Redis rate limiting, and atomic inquiry and notification persistence. The inquiry form generates a UUID v4 per draft submission and reuses it if the response is uncertain. POST requests with that key return HTTP 201 with an inquiry reference. Repeating the same validated payload returns the original reference. A different payload with the same key returns HTTP 409. The unique index permits existing rows and legacy clients without a key. Clients that omit the header keep the original HTTP 201 response shape. Replay protection requires a key.

## Architecture

- PostgreSQL + Prisma: `Inquiry` owns personal data and a workflow state (NEW, REVIEWING, RESOLVED, ARCHIVED). Existing inquiries survive the additive migration, defaulting to NEW; they are **not** backfilled with notification events.
- An optional one-to-one `NotificationEvent` outbox row is created atomically with every new inquiry. It stores an event reference, delivery state, attempt count, lease and error category, not a duplicate copy of inquiry contents.
- Redis: HMAC-keyed fixed-window 10 requests/60 seconds with connection/operation deadlines, fail-closed behavior and a conservative shared bucket unless a controlled ingress overwrites the IP header.
- GET /api/health remains liveness only; GET /api/ready checks database tables/columns and Redis, returning only `{"status":"ready"}` (200) or `{"status":"unavailable"}` (503). Readiness does not enable intake or establish notification delivery, full migration history, security or uptime.
- Notification worker: explicit opt-in, atomic conditional claims, 60-second token-fenced lease, exponential retry (30 seconds to 1 hour cap, eight attempts), expired-lease recovery and DEAD state after permanent failure/exhaustion. This is at-least-once delivery; a receiver must deduplicate by event ID. HTTP 2xx means accepted by the configured receiver, not necessarily delivered to a mailbox. A final expired attempt may have been accepted before the worker crashed.
- No public read/list/edit/delete endpoint, authentication, admin interface or actual email provider yet. These are separate phases.

## 1. Local setup (new/empty development database)

Run from the active project root. Preserve your existing .env and database volume.

```bash
test -f .env || cp .env.example .env
docker compose up -d db redis
docker compose ps
npm run db:generate
npm run db:migrate
npm run db:status
```

Ensure your existing .env contains the following local development configuration (do not replace valid production settings):

```dotenv
DATABASE_URL="postgresql://bitforge:bitforge@127.0.0.1:5432/bitforge?schema=public"
REDIS_URL="redis://127.0.0.1:6379"
RATE_LIMIT_SECRET="<unique 32+ character secret>"
CONTACT_INQUIRIES_ENABLED=false
TRUST_PROXY_HEADERS=false
NOTIFICATION_WORKER_ENABLED=false
NOTIFICATION_WEBHOOK_URL=""
NOTIFICATION_WEBHOOK_TOKEN=""
```

Generate the secret locally with `openssl rand -hex 32`; edit .env with the output. Never share or commit it. Compose passwords are development-only; do not expose the service ports. A database URL with scoped TLS, private connectivity and statement timeouts is required for a production environment.

### Existing Studio 14.0 database created by prisma db push

**Stop if migration history is uncertain or the schema differs. Never reset or drop the existing database.** If the initial migrate reports P3005 for a nonempty database that was created *exactly* from the prior schema:

1. Confirm that the DATABASE_URL points to the intended local database and stop writes.
2. Take a backup of the intended database. For the unmodified local Compose example:

```bash
umask 077
docker compose exec -T db pg_dump -U bitforge -Fc bitforge > "$HOME/bitforge-before-14.1-$(date +%Y%m%d-%H%M%S).dump"
npm run db:status
npm run db:baseline:check
```

3. Verify the dump is readable/restorable in a separate database and confirm that there is no earlier migration history. Only if the legacy schema diff is empty and the initial migration is not already recorded, mark the baseline applied, then deploy the new migration:

```bash
npm exec -- prisma migrate resolve --applied 20261228090000_initial_inquiry
npm run db:migrate
npm run db:status
```

The check compares the Prisma-visible schema, not every database object or data invariant. If a different database/history exists, stop and review a custom migration instead. Do not use db push for the migrated environment.

## 2. Verify locally

```bash
npm run typecheck
npm run verify:release
npm run verify:backend
npm run build
npm run dev -- --hostname 127.0.0.1
```

In another terminal:

```bash
curl -i http://127.0.0.1:3000/api/health
curl -i http://127.0.0.1:3000/api/ready
npm run notifications:stats
```

After readiness is 200 and you approve local test intake, set CONTACT_INQUIRIES_ENABLED=true in .env and restart the server. Send only synthetic requests; the public form will accept submissions when enabled. No real notification will be attempted unless a separate worker is enabled and started. To verify a real inquiry in the local database, use the count-only stats command or run Prisma Studio on loopback with synthetic data; do not expose Prisma Studio online.

## 3. Disposable live integration test

Use a separate local database named bitforge_test and a local Redis instance. Do not use an existing production or populated database. Use an unused port and stop any other local test instance first.

```bash
docker compose exec -T db createdb -U bitforge bitforge_test
(
  export DATABASE_URL='postgresql://bitforge:bitforge@127.0.0.1:5432/bitforge_test?schema=public'
  export REDIS_URL='redis://127.0.0.1:6379'
  export RATE_LIMIT_SECRET="$(openssl rand -hex 32)"
  export CONTACT_INQUIRIES_ENABLED=true
  export TRUST_PROXY_HEADERS=true
  export BITFORGE_LIVE_TEST=true
  export NOTIFICATION_WORKER_ENABLED=false
  npm run db:migrate || exit 1
  npm run build || exit 1
  node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3001 &
  pid=$!
  trap 'kill "$pid" 2>/dev/null || true' EXIT
  for attempt in {1..30}; do
    if curl --fail --silent http://127.0.0.1:3001/api/ready; then break; fi
    sleep 1
  done
  npm run verify:backend:live -- http://127.0.0.1:3001
)
```

This script refuses non-loopback DB, Redis and HTTP URLs, requires an empty test database and explicit opt-in. It uses synthetic inquiries to check readiness, the atomic inquiry/outbox pair, concurrent replay, conflicting keys and payloads, validation, rate limits, concurrent notification claims, lease recovery, retry and terminal failure. It uses an injected receiver and cleans up only its synthetic rows and Redis rate key. No external webhook is sent. The CI job uses a disposable PostgreSQL and Redis service. The live test requires the same secret, DB, Redis, and trusted-header settings in both server and test process. TRUST_PROXY_HEADERS=true here is for the isolated test only; do not use it on a directly accessible service.

## 4. Notification integration (optional)

Choose an authorized private HTTPS receiver that can validate a Bearer token and deduplicate by Idempotency-Key. Example application contract:

```json
{"type":"inquiry.received","eventId":"<event-id>","inquiryId":"<inquiry-id>","createdAt":"<timestamp>"}
```

No name, email, message or category is sent. The receiver must return 2xx only after it accepts the event and deduplicate the stable event ID before producing side effects. Configure NOTIFICATION_WEBHOOK_URL (HTTPS, no query/fragment/userinfo), NOTIFICATION_WEBHOOK_TOKEN (unique 32+ chars), and NOTIFICATION_WORKER_ENABLED=true only after you control and approve that receiver. Use an outbound allowlist at production ingress/egress. Configure no automatic redirects. The worker logs states/counts, not message contents or secrets.

```bash
npm run notifications:work -- --once
npm run notifications:work
npm run notifications:stats
```

Run the long-lived worker under a supervised process with restart/backoff and monitor DEAD and stale SENDING counts. No automatic DEAD requeue is provided: an operator must reconcile receiver state before retrying an uncertain notification. An actual email/notification provider is not configured in this release.

## Release limitations

Live PostgreSQL/Redis/Docker services were not available in the authoring workspace. The supplied live test and CI have not been executed there. Existing Studio 14.0 dependency advisories, admin authentication, operator authorization, retention/consent, backup restore, real receiver verification, hardened ingress and deployment blockers remain outstanding. Use only local synthetic test data until these are resolved. Prisma query timeouts/connection pool bounds should be configured and verified for the target infrastructure; the public readiness deadline does not cancel DB I/O.

## Verification performed before packaging

- Prisma schema validation and TypeScript check passed.
- Production build succeeded (124 static generation entries).
- Existing release checks and backend unit tests passed with mocked infrastructure.
- Production HTTP regression: 113 unique pages, 112 internal destinations, 281 referenced assets, 89 navigation routes, and existing anchors, headers and disabled-contact checks passed.
- Frontiers regression: 12 future scenarios, 60 experiment configurations, three leadership messages, exact artwork bytes and cross-links passed.
- Documentation verification: 87 simulated/actual-handler equivalence checks with mocked persistence and rate limiting passed.
- With no infrastructure configured, liveness returned 200, readiness returned 503, and the disabled worker attempted no notifications.
- Real database migration, Redis integration and external webhook delivery remain unverified here.

## Rolling back an application release

Disable intake and stop the notification worker before rolling back an application build. The submission key migration is additive. Keep it applied when rolling back to the preceding Studio 14.1 build so existing inquiries and outbox rows stay intact. Restoring the preceding build removes keyed replay support, so keep intake disabled until a compatible build has been verified. Do not reverse the migration by dropping inquiry or outbox data.
