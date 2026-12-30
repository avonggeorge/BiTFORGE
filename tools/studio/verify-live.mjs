import { verifyCommandAccess, verifyEmptyCommand, verifyCommandScopes, verifyRestrictedLanding } from "./verify-command.mjs";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { PrismaClient } from "@prisma/client";

const base = new URL(process.argv[2] ?? "http://127.0.0.1:31142");
const database = new URL(process.env.DATABASE_URL);
const redis = new URL(process.env.REDIS_URL);
const loopback = url => ["127.0.0.1", "localhost", "[::1]"].includes(url.hostname);
assert.equal(process.env.BITFORGE_STUDIO_AUTH_TEST, "true", "Explicit opt-in for disposable tests is required");
assert.ok(loopback(base) && loopback(database) && loopback(redis) && database.pathname === "/bitforge_auth_test");
assert.equal(process.env.STUDIO_AUTH_ORIGIN, base.origin);
assert.equal(process.env.TRUST_PROXY_HEADERS, "true");

const db = new PrismaClient();
const password = randomBytes(24).toString("hex");
const email = name => name + "@example.invalid";
let bucket = 1;

function provision(command, name, role) {
  const args = ["tools/studio/provision.mjs", command, email(name), name];
  if (role) args.push(role);
  const result = spawnSync(process.execPath, args, { input: password + "\n", encoding: "utf8" });
  return result.status;
}

function request(path, { cookie, method = "GET", body, origin = base.origin, ip = "10.6.0.1" } = {}) {
  return fetch(new URL(path, base), {
    method, redirect: "manual", signal: AbortSignal.timeout(15000),
    headers: { Connection: "close", Origin: origin, "X-Forwarded-For": ip, ...(cookie ? { Cookie: cookie } : {}),
      ...(body ? { "Content-Type": "application/json" } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
}

function signIn(name, options = {}) {
  return request("/api/auth/sign-in/email", { method: "POST", body: { email: email(name), password, rememberMe: false },
    ip: "10.8.0." + bucket++, ...options });
}

async function session(name) {
  const response = await signIn(name);
  assert.equal(response.status, 200, name);
  const cookie = response.headers.getSetCookie().find(value => value.includes("session_token="));
  assert.ok(cookie && /httponly/i.test(cookie), "The session cookie must be HttpOnly");
  assert.ok(/samesite=lax/i.test(cookie), "The session cookie must use SameSite=Lax");
  if (base.protocol === "https:") assert.ok(/secure/i.test(cookie), "The HTTPS session cookie must be Secure");
  const body = await response.json();
  assert.ok(body.ok === true && Object.keys(body).length === 1, "Sign-in returns a success flag and no token in the body");
  return cookie.split(";")[0];
}

const inquiries = "/api/studio/inquiries";
const accountPath = id => "/api/studio/accounts/" + id;
const patch = (path, cookie, body, options = {}) => request(path, { method: "PATCH", cookie, body, ...options });
const seed = (name, assignedToId) => db.inquiry.create({
  data: { name, assignedToId, email: email(name), category: "QA", message: "Synthetic Studio RBAC inquiry." },
});

try {
  assert.equal(await db.user.count(), 0);
  assert.equal(await db.inquiry.count(), 0);
  await verifyCommandAccess(request);
  assert.equal((await request(inquiries)).status, 401);
  assert.equal((await request("/api/auth/sign-up/email", {
    method: "POST", body: { email: email("public"), password, name: "Public" },
  })).status, 404);

  assert.equal(provision("bootstrap", "super"), 0);
  assert.notEqual(provision("bootstrap", "other-super"), 0);
  for (const [name, role] of [
    ["admin", "ADMIN"], ["support-a", "SUPPORT"], ["support-b", "SUPPORT"],
    ["editor", "EDITOR"], ["engineer", "ENGINEER"], ["client", "CLIENT"],
  ]) assert.equal(provision("create", name, role), 0);

  assert.equal((await signIn("super", { origin: "https://example.invalid" })).status, 403);
  assert.notEqual((await signIn("admin")).status, 200, "An inactive account cannot sign in");
  const superCookie = await session("super");
  await verifyEmptyCommand(request, superCookie);
  const users = Object.fromEntries((await db.user.findMany()).map(user => [user.name, user.id]));
  for (const [name, id] of Object.entries(users)) {
    if (name !== "super") assert.equal((await patch(accountPath(id), superCookie, { active: true })).status, 200);
  }
  assert.equal((await patch(accountPath(users.super), superCookie, { active: false })).status, 404);

  const admin = await session("admin");
  const support = await session("support-a");
  const a = await seed("assigned-a", users["support-a"]);
  const b = await seed("assigned-b", users["support-b"]);
  const unassigned = await seed("unassigned");
  assert.equal((await request("/studio", { cookie: admin })).status, 200);
  assert.equal((await patch(accountPath(users.client), admin, { active: false })).status, 403);

  const own = await (await request(inquiries, { cookie: support })).json();
  assert.deepEqual(own.inquiries.map(inquiry => inquiry.id), [a.id]);
  assert.equal((await patch(inquiries + "/" + b.id, support, { status: "RESOLVED" })).status, 404);
  assert.equal((await patch(inquiries + "/" + a.id, support, { assignedToId: users["support-b"] })).status, 403);
  assert.equal((await patch(inquiries + "/" + a.id, support, { status: "REVIEWING" })).status, 200);
  assert.equal((await patch(inquiries + "/" + a.id, admin, { status: "RESOLVED" }, { origin: "https://example.invalid" })).status, 403);
  assert.equal((await patch(inquiries + "/" + unassigned.id, admin, { assignedToId: users["support-a"] })).status, 200);
  const all = await (await request(inquiries, { cookie: admin })).json();
  assert.equal(all.inquiries.length, 3);
  await verifyCommandScopes({ request, db, admin, superCookie, support });

  for (const name of ["editor", "engineer", "client"]) {
    const cookie = await session(name);
    await verifyRestrictedLanding(request, cookie);
    const page = await request("/studio", { cookie });
    assert.equal(page.status, 200);
    assert.ok(!(await page.text()).includes("Synthetic Studio RBAC inquiry."), "Inquiry details must stay out of the page payload");
    assert.equal((await request(inquiries, { cookie })).status, 403);
    assert.equal((await patch(inquiries + "/" + a.id, cookie, { status: "ARCHIVED" })).status, 403);
  }

  await db.session.updateMany({ where: { userId: users["support-a"] }, data: { expiresAt: new Date(0) } });
  assert.equal((await request(inquiries, { cookie: support })).status, 401);
  const loggedOut = await session("support-a");
  assert.equal((await request("/api/auth/sign-out", { method: "POST", cookie: loggedOut, body: {} })).status, 200);
  assert.equal((await request(inquiries, { cookie: loggedOut })).status, 401);

  const revoked = await session("support-a");
  assert.equal((await patch(accountPath(users["support-a"]), superCookie, { active: false })).status, 200);
  assert.equal((await request(inquiries, { cookie: revoked })).status, 401);
  assert.notEqual((await signIn("support-a")).status, 200);
  assert.equal((await patch(accountPath(users["support-a"]), superCookie, { active: true })).status, 200);
  assert.equal((await request(inquiries, { cookie: revoked })).status, 401);
  assert.equal((await request(inquiries, { cookie: await session("support-a") })).status, 200);

  for (let attempt = 0; attempt < 10; attempt++) {
    const rejected = await signIn("unknown", { ip: "10.8.2.1" });
    assert.equal(rejected.status, 401);
  }
  const throttled = await signIn("unknown", { ip: "10.8.2.1" });
  assert.equal(throttled.status, 429);
  assert.equal(throttled.headers.get("retry-after"), "60");
  const events = new Set((await db.studioAuditEvent.findMany()).map(event => event.action));
  for (const action of ["SIGN_IN", "SIGN_OUT", "ACCOUNT_ACTIVATED", "ACCOUNT_DEACTIVATED", "INQUIRY_ASSIGNED", "INQUIRY_STATUS_REVIEWING"]) {
    assert.ok(events.has(action), action);
  }

  console.log("Studio live checks passed: bootstrap, six roles, ownership and origin checks, login throttling, logout, expiry, deactivation, scoped aggregates, private responses, forbidden routes, empty statistics, and sanitized audit events.");
} finally {
  await db.$disconnect();
}
