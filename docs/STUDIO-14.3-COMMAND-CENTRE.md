# BiTFORGE Command Centre

Studio 14.3 adds a dedicated administrative workspace to the existing Next.js application. The Studio layout uses its own responsive design system. The public layout retains its existing header, footer, and interaction components on public routes. Better Auth, PostgreSQL, Redis, the existing session rules, and the existing inquiry and account APIs remain the foundation.

## Routes and components

| Route | Purpose | Required permission |
| --- | --- | --- |
| /studio/login | Studio sign-in | Public page with instance-level auth configuration |
| /studio | Role-scoped overview | Active Studio session |
| /studio/inquiries | Inquiry queue, status changes, support assignment | reviewInquiries, plus assignInquiries to assign |
| /studio/users | Activate and deactivate provisioned accounts | manageAccounts |
| /studio/infrastructure | Application, PostgreSQL, Redis and worker configuration checks | viewOperations |
| /studio/security | Current authentication configuration | viewOperations |
| /studio/audit-logs | Sanitized audit activity for the last 30 days | viewAudit |

The authenticated route group uses the StudioShell, sidebar, header, breadcrumbs, mobile drawer and command palette. Server components fetch data after checking the current session and permissions. Interactive controls use the existing Studio forms and API handlers. Metrics, trend and status charts, service health, audit activity and tables share display components. The overview shows loading feedback and Studio has a scoped error boundary.

Open the command palette with Ctrl+K or Cmd+K. Type a module name, use the arrow keys to choose a result, and press Enter to open it. Escape closes the palette and drawer. The server supplies only the allowed module URLs. The palette searches module names and keywords. Inquiry records and account records stay out of the palette.

Client, project and content management, advanced analytics, and settings remain future modules.

## Permissions and data

| Role | Inquiry scope | Assign inquiries | Manage accounts | Operations and audit |
| --- | --- | --- | --- | --- |
| SUPER_ADMIN | All | Yes | Yes | Yes |
| ADMIN | All | Yes | No | No |
| SUPPORT | Assigned to the current account | No | No | No |
| EDITOR | None | No | No | No |
| ENGINEER | None | No | No | No |
| CLIENT | None | No | No | No |

The new viewOperations and viewAudit permissions are explicit and granted only to SUPER_ADMIN. Protected pages redirect anonymous requests to sign-in and return 404 for an authenticated actor without the page permission. Existing API authorization and origin checks still apply to direct requests.

The overview uses PostgreSQL and the same inquiry scope as the inquiry API. The selected range covers 7, 30 or 90 UTC calendar days including today. Invalid selections use 30 days. Status counts describe the current workflow state of inquiries created in the range. Assignment workload counts assigned inquiries created in that range and shows the six busiest assignments. Account and outbox counts are current workspace-wide values visible only to SUPER_ADMIN. Lists fetch 20 records plus one pagination sentinel. Assignment controls paginate active support accounts in groups of 40 and resolve existing assignments separately.

Infrastructure checks the running application request, a PostgreSQL probe and a Redis PING with an availability deadline. Worker state describes configuration only. Disabled indicates opt-out, Unavailable indicates invalid configuration, and Unverified indicates enabled configuration without independent evidence of worker execution. The outbox counts report delivery states. Audit pages omit actors, targets and request contents and show action labels and timestamps. No new columns, migration history, API endpoints or runtime dependencies are introduced.

### Existing API contracts

- GET /api/studio/inquiries returns the existing scoped inquiry list.
- PATCH /api/studio/inquiries/[id] accepts status or assignedToId after the existing origin and permission checks.
- PATCH /api/studio/accounts/[id] accepts active after the existing account-management check.
- POST /api/auth/sign-in/email and POST /api/auth/sign-out use the existing Better Auth flow. Configuration is in [the authentication guide](STUDIO-14.2-AUTHENTICATION.md).
- GET /api/health and GET /api/ready keep their existing public response contracts.

## Verification and preview

Start from a disposable PostgreSQL and Redis setup. For sign-in, set the exact local STUDIO_AUTH_ORIGIN and use STUDIO_AUTH_ALLOW_LOCAL_HTTP=true only on loopback. Keep the notification worker disabled for verification.

    npm run db:generate
    npm run typecheck
    npm run verify:release
    npm run verify:backend
    npm run build

With a fresh bitforge_auth_test database and a Studio-enabled local server, run the combined authentication and Command Centre acceptance suite. It provisions synthetic accounts and inquiries only.

    BITFORGE_STUDIO_AUTH_TEST=true npm run verify:studio:live -- "$STUDIO_AUTH_ORIGIN"

The optional browser suite uses Playwright from a temporary installation. Run it after the API suite and point STUDIO_PLAYWRIGHT_MODULE at that installation's Playwright index.mjs. The browser suite uses synthetic accounts and checks permission-filtered search and six viewport widths with reduced motion enabled.

    BITFORGE_STUDIO_AUTH_TEST=true STUDIO_PLAYWRIGHT_MODULE=/tmp/studio-check/node_modules/playwright/index.mjs node --env-file-if-exists=.env tools/studio/verify-command-browser.mjs

The environment suite checks a second instance with auth disabled, then pauses Redis and PostgreSQL in turn. It requires loopback connections to disposable Docker containers named bitforge143-qa-redis-N and bitforge143-qa-db-N, each labeled bitforge.studio.qa=14.3 and started with --rm, the relevant data directory as tmpfs, and loopback-only published ports. Export STUDIO_TEST_DISABLED_ORIGIN, STUDIO_TEST_REDIS_CONTAINER and STUDIO_TEST_DB_CONTAINER for the fixtures. The suite verifies the container label, tmpfs and port ownership before pausing either service.

    BITFORGE_STUDIO_AUTH_TEST=true node --env-file-if-exists=.env tools/studio/verify-command-environment.mjs

Run Studio 14.1 live tests on a separate disposable bitforge_test database. The [backend guide](STUDIO-14.1-BACKEND.md) describes that setup. For a local preview, use /studio/login and /studio on the loopback app URL. Studio auth defaults to disabled.

## Release and rollback

Existing Compose database migration history still requires review before changing that database. The three high-severity npm audit entries in the Prisma tooling dependency chain remain production blockers. Studio 14.3 requires no database rollback. To take the workspace offline, disable Studio authentication and restart the app. Restore the 14.2 application build to roll back the interface while retaining existing records, assignments and audit history.
