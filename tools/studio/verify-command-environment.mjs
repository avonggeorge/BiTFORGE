import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { randomBytes, randomUUID } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "better-auth/crypto";

assert.equal(process.env.BITFORGE_STUDIO_AUTH_TEST, "true");
const database = new URL(process.env.DATABASE_URL);
const cache = new URL(process.env.REDIS_URL);
assert.equal(database.pathname, "/bitforge_auth_test");
const loopback = host => ["127.0.0.1", "localhost", "[::1]"].includes(host);
assert.ok(loopback(database.hostname) && loopback(cache.hostname));

const disabled = new URL(process.env.STUDIO_TEST_DISABLED_ORIGIN);
assert.ok(loopback(disabled.hostname));
const offlinePage = await fetch(new URL("/studio", disabled), { redirect: "manual" });
assert.equal(offlinePage.status, 307);
const loginPage = await fetch(new URL("/studio/login", disabled));
assert.match(await loginPage.text(), /Studio sign-in is unavailable on this instance/);
assert.equal((await fetch(new URL("/api/auth/sign-in/email", disabled), { method: "POST" })).status, 503);
console.log("Disabled authentication passed on a separate Studio instance.");

function assertDisposable(container, port, dependency) {
  assert.match(container, /^bitforge143-qa-(db|redis)-\d+$/);
  const details = JSON.parse(execFileSync("docker", ["inspect", container], { encoding: "utf8" }))[0];
  assert.equal(details.Config.Labels["bitforge.studio.qa"], "14.3");
  assert.equal(details.HostConfig.AutoRemove, true);
  assert.ok(Object.hasOwn(details.HostConfig.Tmpfs ?? {}, dependency));
  const mapped = Object.values(details.NetworkSettings.Ports).flat().find(entry => entry?.HostPort === port);
  assert.equal(mapped?.HostIp, "127.0.0.1");
}
const origin = process.env.STUDIO_AUTH_ORIGIN;
assert.equal(new URL(origin).hostname, "127.0.0.1");
const redis = process.env.STUDIO_TEST_REDIS_CONTAINER;
const postgres = process.env.STUDIO_TEST_DB_CONTAINER;
assertDisposable(redis, cache.port, "/data");
assertDisposable(postgres, database.port, "/var/lib/postgresql/data");
const db = new PrismaClient();
const password = randomBytes(24).toString("hex");
const id = randomUUID();
const email = id + "@example.invalid";
await db.user.create({
  data: { id, email, name: "Failure test", active: true, role: "SUPER_ADMIN", emailVerified: true,
    accounts: { create: { id: randomUUID(), accountId: id, providerId: "credential", password: await hashPassword(password) } } },
});
const signIn = () => fetch(origin + "/api/auth/sign-in/email", {
  method: "POST", headers: { Origin: origin, "X-Forwarded-For": "10.52.0.5", "Content-Type": "application/json", Connection: "close" },
  body: JSON.stringify({ email, password }), signal: AbortSignal.timeout(16000),
});
const login = await signIn();
assert.equal(login.status, 200);
const cookie = login.headers.getSetCookie().find(value => value.includes("session_token=")).split(";")[0];
const get = path => fetch(origin + path, { headers: { Cookie: cookie, Connection: "close" }, signal: AbortSignal.timeout(23000), redirect: "manual" });
const docker = (command, container) => execFileSync("docker", [command, container], { stdio: "ignore" });
try {
  docker("pause", redis);
  try {
    const service = await get("/studio/infrastructure");
    assert.equal(service.status, 200);
    const html = await service.text();
    assert.match(html, /Redis<\/span>.*Unavailable/);
    assert.equal((await signIn()).status, 503);
    assert.equal((await get("/api/ready")).status, 503);
  } finally { docker("unpause", redis); }

  docker("pause", postgres);
  try {
    const dashboard = await get("/studio");
    const html = await dashboard.text();
    assert.doesNotMatch(html, /Total inquiries<\/p><strong>|Synthetic Studio RBAC inquiry/);
    assert.ok(dashboard.status >= 500 || html.includes("Studio is temporarily unavailable") || dashboard.status === 307);
    assert.equal((await get("/api/ready")).status, 503);
    assert.equal((await get("/api/health")).status, 200);
  } finally { docker("unpause", postgres); }
  console.log("Redis degradation, fail-closed sign-in, PostgreSQL protection and independent liveness passed.");
} finally { await db.$disconnect(); }
