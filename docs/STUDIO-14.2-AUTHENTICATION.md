# Studio 14.2 authentication and access control

Studio sign-in lives at /studio/login. The protected Studio page is /studio. Better Auth manages password verification and database sessions. Sessions expire after eight hours. Signing out revokes the current session. Deactivation revokes every session for the account. Public signup is closed.

## Permissions

| Role | Read and update inquiries | Assign inquiries | Activate and deactivate accounts |
| --- | --- | --- | --- |
| SUPER_ADMIN | All | Yes | Staff and client accounts |
| ADMIN | All | Yes | No |
| SUPPORT | Assigned to the signed-in account | No | No |
| EDITOR | No | No | No |
| ENGINEER | No | No | No |
| CLIENT | No | No | No |

Active members of every role can sign in. Editors, engineers, and clients have no inquiry permissions. The public inquiry form does not establish account ownership. Only assign inquiries to active support accounts. Studio stores audit action names, actor and target identifiers, and timestamps for session and administrative changes.

## Configure and migrate

Set STUDIO_AUTH_ORIGIN to the exact origin, including scheme and any non-default port. For example, use https://studio.example.invalid, with no trailing slash. Generate a separate authentication secret with openssl rand -hex 32. Leave STUDIO_AUTH_ENABLED=false until configuration and migration are complete. For an isolated loopback HTTP test, also set STUDIO_AUTH_ALLOW_LOCAL_HTTP=true. Production requires HTTPS.

Reuse the PostgreSQL and Redis settings from the [Studio 14.1 guide](STUDIO-14.1-BACKEND.md). Sign-in uses the Redis rate limiter and depends on a valid RATE_LIMIT_SECRET. Set TRUST_PROXY_HEADERS=true only when a trusted ingress replaces the client IP header and blocks direct access to the application. Without a trusted IP header, sign-in uses a shared rate limit. Set ingress request size and time limits for authentication traffic.

Migration 20261229110000_studio_accounts adds authentication tables, audit records, and nullable support assignments. Review migration status and the backup before applying it to an existing database. For a disposable database, generate Prisma types, apply the migration, and verify its status.

    npm run db:generate
    npm run db:migrate
    npm run db:status

## Provision accounts

Run provisioning from a trusted local shell with the intended DATABASE_URL selected. The first super administrator is created by bootstrap. The command refuses a second bootstrap. Subsequent staff and client accounts start inactive and require activation by the super administrator. A super administrator cannot be deactivated through the app.

Use a password manager to generate and share initial passwords through an authorized channel. Pass each password through stdin.

    read -rs studio_password
    printf '%s\n' "$studio_password" | npm run studio:provision -- bootstrap admin@example.invalid "Studio Administrator"
    unset studio_password

Use the same stdin procedure with the create subcommand to provision another role.

    read -rs studio_password
    printf '%s\n' "$studio_password" | npm run studio:provision -- create support@example.invalid "Support Operator" SUPPORT
    unset studio_password

## Verify the release

Use a fresh disposable database named bitforge_auth_test and loopback Redis. Start the app with Studio auth enabled and TRUST_PROXY_HEADERS=true for this isolated test. Set STUDIO_AUTH_ORIGIN to the exact URL used by the test. The test provisions synthetic accounts and leaves them in the disposable database until teardown.

    BITFORGE_STUDIO_AUTH_TEST=true npm run verify:studio:live -- http://127.0.0.1:31142

Use HTTPS with a trusted local test certificate to verify production cookie attributes. Run the Studio 14.1 acceptance checks separately with Studio auth disabled.

## Roll back auth

Disable Studio auth and restart the app to take Studio access offline. Leave the additive migration applied to retain accounts, assignments, and audit history. If sessions need immediate revocation, remove them through an approved database operation before enabling Studio auth again.
