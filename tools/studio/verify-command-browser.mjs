import assert from "node:assert/strict";
import { randomBytes, randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "better-auth/crypto";

const origin = new URL(process.env.STUDIO_AUTH_ORIGIN);
const dbUrl = new URL(process.env.DATABASE_URL);
const local = host => ["127.0.0.1", "localhost", "[::1]"].includes(host);
assert.equal(process.env.BITFORGE_STUDIO_AUTH_TEST, "true");
assert.ok(local(origin.hostname) && local(dbUrl.hostname) && dbUrl.pathname === "/bitforge_auth_test");
const { chromium } = await import(pathToFileURL(process.env.STUDIO_PLAYWRIGHT_MODULE).href);
const db = new PrismaClient();
const browser = await chromium.launch();
const password = randomBytes(24).toString("hex");
const hash = await hashPassword(password);
const roles = {
  SUPER_ADMIN: ["Overview", "Inquiries", "Accounts", "Infrastructure", "Security", "Audit log"],
  ADMIN: ["Overview", "Inquiries"], SUPPORT: ["Overview", "Inquiries"],
  EDITOR: ["Overview"], ENGINEER: ["Overview"], CLIENT: ["Overview"],
};
const screenshots = process.env.STUDIO_SCREENSHOTS;
const visiblePageErrors = [];

try {
  assert.ok(await db.inquiry.count() > 0, "Run the synthetic Studio API suite first");
  const publicPage = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  await publicPage.goto(origin.href);
  assert.equal(await publicPage.locator(".genesis-chapter").count(), 6);
  const explore = publicPage.getByRole("button", { name: "Explore" });
  await explore.focus();
  await publicPage.keyboard.press("Enter");
  await publicPage.getByRole("dialog").waitFor();
  await publicPage.keyboard.press("Escape");
  await publicPage.getByRole("dialog").waitFor({ state: "hidden" });
  await publicPage.close();
  console.log("Public homepage chapters and responsive keyboard navigation passed.");
  for (const [index, [role, options]] of Object.entries(roles).entries()) {
    const id = randomUUID();
    const email = randomUUID() + "@example.invalid";
    await db.user.create({
      data: { id, email, name: "Browser QA " + role, active: true, emailVerified: true, role,
        accounts: { create: { id: randomUUID(), accountId: id, providerId: "credential", password: hash } } },
    });
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce",
      ignoreHTTPSErrors: true, extraHTTPHeaders: { "X-Forwarded-For": "10.33.0." + (index + 1) } });
    page.on("pageerror", error => visiblePageErrors.push(error.message));
    await page.goto(origin + "studio/login");
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password").fill(password);
    await page.getByRole("button", { name: "Sign in", exact: true }).click();
    await page.waitForURL("**/studio");
    await page.getByRole("heading", { level: 1 }).waitFor();
    assert.equal(await page.locator("#bf-explore").count(), 0);
    await page.keyboard.press("Control+k");
    const palette = page.getByRole("dialog", { name: "Find a module" });
    await palette.waitFor();
    await page.getByRole("combobox", { name: "Search Studio modules" }).waitFor();
    assert.deepEqual((await palette.getByRole("option").allTextContents()).map(value => value.trim()), options, role);
    await page.keyboard.press("Escape");
    await palette.waitFor({ state: "hidden" });

    if (role === "SUPER_ADMIN") {
      for (const width of [360, 390, 768, 1024, 1440, 1920]) {
        await page.setViewportSize({ width, height: 950 });
        await page.goto(origin + "studio");
        await page.getByRole("heading", { name: "Inquiry volume" }).waitFor();
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Viewport overflow at " + width);
        if (width < 821) {
          await page.getByRole("button", { name: "Open navigation" }).click();
          const drawer = page.getByRole("dialog", { name: "Studio navigation" });
          await drawer.getByRole("link", { name: "Inquiries" }).click();
          await page.waitForURL("**/studio/inquiries");
          await drawer.waitFor({ state: "hidden" });
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Table overflow at " + width);
          await page.goto(origin + "studio");
          await page.getByRole("heading", { name: "Inquiry volume" }).waitFor();
        } else {
          await page.getByRole("button", { name: "Collapse sidebar" }).click();
          await page.getByRole("button", { name: "Expand sidebar" }).click();
        }
        assert.equal(await page.locator("[data-studio-shell]").evaluate(node => getComputedStyle(node).transitionDuration), "0s");
        if (screenshots && [390, 1440].includes(width)) await page.screenshot({ path: screenshots + "/studio-" + width + ".png", fullPage: true });
        console.log("Responsive navigation, overflow and reduced motion passed at " + width + "px.");
      }
      await page.getByRole("button", { name: "Open command palette" }).click();
      await page.getByRole("combobox", { name: "Search Studio modules" }).fill("audit");
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("Enter");
      await page.waitForURL("**/studio/audit-logs");
      await page.getByRole("heading", { name: "Recorded events" }).waitFor();
      await page.getByLabel("Account menu").click();
      await page.getByRole("button", { name: "Sign out" }).click();
      await page.waitForURL("**/studio/login");
    }
    await page.close();
  }
  assert.deepEqual(visiblePageErrors, []);
  console.log("Command palette authorization passed for all six roles.");
} finally {
  await browser.close();
  await db.$disconnect();
}
