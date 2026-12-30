import assert from "node:assert/strict";

export async function verifyCommandAccess(request) {
  for (const path of ["/studio", "/studio/inquiries", "/studio/users", "/studio/infrastructure", "/studio/audit-logs", "/studio/security"]) {
    const response = await request(path);
    assert.equal(response.status, 307, path);
    assert.equal(new URL(response.headers.get("location"), "http://127.0.0.1").pathname, "/studio/login");
  }
}

async function overview(request, cookie, range = "") {
  const response = await request("/studio" + range, { cookie });
  assert.equal(response.status, 200);
  assert.match(response.headers.get("cache-control") ?? "", /no-store/);
  return response.text();
}

function total(html, value) {
  assert.ok(html.includes("Total inquiries</p><strong>" + value + "</strong>"), "Unexpected inquiry total");
}

export async function verifyEmptyCommand(request, cookie) {
  const html = await overview(request, cookie);
  total(html, 0);
  assert.ok(html.includes("No inquiries in this date range."));
}

export async function verifyCommandScopes({ request, db, admin, superCookie, support }) {
  const [supportBefore, adminPage, supportAfter, ownerPage] = await Promise.all([
    overview(request, support), overview(request, admin), overview(request, support), overview(request, superCookie),
  ]);
  total(supportBefore, 2);
  total(adminPage, 3);
  total(supportAfter, 2);
  total(ownerPage, 3);
  assert.doesNotMatch(supportBefore, /Recent activity|Active accounts|Notification queue|assigned-b@example/);
  assert.doesNotMatch(adminPage, /Recent activity|Active accounts|Notification queue/);
  assert.match(ownerPage, /Recent activity/);

  await db.inquiry.create({
    data: { name: "Old fixture", email: "old-fixture@example.invalid", category: "QA", message: "Synthetic historical inquiry.",
      createdAt: new Date(Date.now() - 40 * 86_400_000) },
  });
  total(await overview(request, admin, "?range=7"), 3);
  total(await overview(request, admin, "?range=invalid"), 3);
  total(await overview(request, admin, "?range=90"), 4);
  total(await overview(request, support, "?range=90"), 2);

  const inquiryPage = await request("/studio/inquiries", { cookie: support });
  assert.equal(inquiryPage.status, 200);
  const inquiryHtml = await inquiryPage.text();
  assert.match(inquiryHtml, /assigned-a@example/);
  assert.doesNotMatch(inquiryHtml, /assigned-b@example|old-fixture@example/);
  for (const path of ["/studio/users", "/studio/infrastructure", "/studio/security", "/studio/audit-logs"]) {
    for (const cookie of [admin, support]) {
      const response = await request(path, { cookie });
      assert.equal(response.status, 404, path);
    }
  }

  await db.studioAuditEvent.create({ data: { action: "SECRET_SYNTHETIC_AUDIT_PAYLOAD", targetId: "SECRET_SYNTHETIC_TARGET" } });
  const audit = await request("/studio/audit-logs", { cookie: superCookie });
  assert.equal(audit.status, 200);
  const events = await audit.text();
  assert.match(events, /Studio event/);
  assert.doesNotMatch(events, /SECRET_SYNTHETIC|example\.invalid/);
  for (const [path, heading] of [["/studio/users", "Staff and client accounts"], ["/studio/security", "Access controls"], ["/studio/infrastructure", "Service health"]]) {
    const response = await request(path, { cookie: superCookie });
    assert.equal(response.status, 200, path);
    assert.ok((await response.text()).includes(heading));
  }
}

export async function verifyRestrictedLanding(request, cookie) {
  const html = await overview(request, cookie);
  assert.doesNotMatch(html, /Total inquiries|Recent activity|Service health|Active accounts/);
  assert.equal((await request("/studio/inquiries", { cookie })).status, 404);
}
