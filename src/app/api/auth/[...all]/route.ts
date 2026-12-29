import { studioBody } from "@/server/studio/http";
import { limit } from "@/server/rate-limit";
import { getStudioAuth, studioOrigin } from "@/server/studio/auth";

export const runtime = "nodejs";

const reply = (status: number, error: string, headers: Record<string, string> = {}) =>
  Response.json({ error }, { status, headers: { "Cache-Control": "no-store", ...headers } });

export async function POST(request: Request) {
  const path = new URL(request.url).pathname;
  const signingIn = path === "/api/auth/sign-in/email";
  if (!signingIn && path !== "/api/auth/sign-out") return reply(404, "Not found");

  const auth = getStudioAuth();
  if (!auth) return reply(503, "Studio sign-in unavailable");
  if (request.headers.get("origin") !== studioOrigin()) return reply(403, "Invalid request origin");

  try {
    if (signingIn && !await limit(request, "studio-login")) {
      return reply(429, "Too many sign-in attempts", { "Retry-After": "60" });
    }
    const body = await studioBody(request);
    if (body === null) return reply(400, "Invalid request body");
    const headers = new Headers(request.headers);
    headers.delete("content-length");
    const response = await auth.handler(new Request(request.url, { method: "POST", headers, body }));
    // Keep the provider's cookie handling and expose a minimal response to browser code.
    const responseHeaders = new Headers({ "Cache-Control": "no-store" });
    for (const cookie of response.headers.getSetCookie()) responseHeaders.append("Set-Cookie", cookie);
    void response.body?.cancel().catch(() => {});
    return Response.json(response.ok ? { ok: true } : { error: "Unable to authenticate" }, {
      status: response.ok ? 200 : response.status,
      headers: responseHeaders,
    });
  } catch {
    return reply(503, "Studio sign-in unavailable");
  }
}
