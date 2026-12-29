import { betterAuth } from "better-auth/minimal";
import { prismaAdapter } from "@better-auth/prisma-adapter";
import { db } from "@/server/database";

export function studioOrigin() {
  if (process.env.STUDIO_AUTH_ENABLED !== "true") return null;

  try {
    const configured = process.env.STUDIO_AUTH_ORIGIN;
    if (!configured) return null;
    const url = new URL(configured);
    if (configured !== url.origin) return null;
    if (url.protocol === "https:") return url.origin;

    const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if (url.protocol === "http:" && loopback && process.env.STUDIO_AUTH_ALLOW_LOCAL_HTTP === "true") {
      return url.origin;
    }
  } catch {
    return null;
  }
  return null;
}

function createAuth(origin: string, secret: string) {
  return betterAuth({
    appName: "BiTFORGE Studio",
    baseURL: origin,
    secret,
    trustedOrigins: [origin],
    database: prismaAdapter(db, { provider: "postgresql", transaction: true }),
    emailAndPassword: { enabled: true, disableSignUp: true, minPasswordLength: 14, maxPasswordLength: 128 },
    disabledPaths: ["/sign-up/email"],
    telemetry: { enabled: false },
    logger: { disabled: true },
    rateLimit: { enabled: false }, // The mounted login route applies the shared Redis limit.
    session: { expiresIn: 8 * 60 * 60, disableSessionRefresh: true, cookieCache: { enabled: false } },
    advanced: { useSecureCookies: origin.startsWith("https:"), cookiePrefix: "bitforge-studio" },
    databaseHooks: {
      session: {
        create: {
          before: async (session) => {
            const user = await db.user.findUnique({ where: { id: session.userId }, select: { active: true } });
            if (!user?.active) return false;
          },
          after: async (session) => {
            await db.studioAuditEvent.create({ data: { actorId: session.userId, action: "SIGN_IN" } });
          },
        },
        delete: {
          after: async (session) => {
            await db.studioAuditEvent.create({ data: { actorId: session.userId, action: "SIGN_OUT" } });
          },
        },
      },
    },
  });
}

let auth: ReturnType<typeof createAuth> | undefined;

export function getStudioAuth() {
  const origin = studioOrigin();
  const secret = process.env.STUDIO_AUTH_SECRET;
  if (!origin || !secret || secret.length < 32) return null;

  auth ??= createAuth(origin, secret);
  return auth;
}
