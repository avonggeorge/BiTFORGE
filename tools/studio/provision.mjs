import { randomUUID } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "better-auth/crypto";

const roles = ["SUPER_ADMIN", "ADMIN", "EDITOR", "ENGINEER", "SUPPORT", "CLIENT"];
const [command, rawEmail, name, requestedRole] = process.argv.slice(2);
const email = rawEmail?.trim().toLowerCase();
const role = command === "bootstrap" ? "SUPER_ADMIN" : requestedRole;
const allowedRole = command === "bootstrap"
  ? requestedRole === undefined
  : roles.includes(role) && role !== "SUPER_ADMIN";

if (!["bootstrap", "create"].includes(command) || !allowedRole ||
    !email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !name?.trim() || name.length > 120 || process.stdin.isTTY) {
  console.error("Usage: npm run studio:provision -- bootstrap EMAIL NAME, or create EMAIL NAME ROLE. Pipe the password on stdin.");
  process.exit(1);
}

let password = "";
for await (const chunk of process.stdin.setEncoding("utf8")) {
  password += chunk;
  if (password.length > 130) break;
}
password = password.replace(/\r?\n$/, "");
if (password.length < 14 || password.length > 128 || /[\r\n]/.test(password)) {
  console.error("Provide a password of 14 to 128 characters on stdin.");
  process.exit(1);
}

const db = new PrismaClient();
try {
  const hash = await hashPassword(password);
  const provisioned = await db.$transaction(async tx => {
    const hasSuperAdmin = !!await tx.user.findFirst({ where: { role: "SUPER_ADMIN" }, select: { id: true } });
    if (hasSuperAdmin === (command === "bootstrap") || await tx.user.findUnique({ where: { email }, select: { id: true } })) {
      return false;
    }

    const id = randomUUID();
    await tx.user.create({
      data: {
        id, email, name: name.trim(), role, emailVerified: true, active: command === "bootstrap",
        accounts: { create: { id: randomUUID(), providerId: "credential", accountId: id, password: hash } },
      },
    });
    await tx.studioAuditEvent.create({
      data: { actorId: command === "bootstrap" ? id : null, targetId: id,
        action: command === "bootstrap" ? "SUPER_ADMIN_BOOTSTRAPPED" : "ACCOUNT_PROVISIONED" },
    });
    return true;
  }, { isolationLevel: "Serializable" });

  if (!provisioned) {
    console.error("Account provisioning refused. Verify the bootstrap and account state.");
    process.exitCode = 1;
  } else {
    console.log(command === "bootstrap" ? "Super administrator provisioned." : "Account provisioned inactive.");
  }
} catch {
  console.error("Account provisioning failed.");
  process.exitCode = 1;
} finally {
  await db.$disconnect();
}
