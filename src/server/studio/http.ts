import { studioOrigin } from "./auth";
import { getStudioActor, can, type StudioActor } from "./access";

export function studioReply(body: object, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function studioBody(request: Request, maximum = 4096) {
  if (request.headers.get("content-type")?.split(";")[0]?.trim() !== "application/json") return null;
  const reader = request.body?.getReader();
  if (!reader) return null;

  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let body = "";
  try {
    while (true) {
      const part = await reader.read();
      if (part.done) return body + decoder.decode();
      bytes += part.value.byteLength;
      if (bytes > maximum) {
        void reader.cancel().catch(() => {});
        return null;
      }
      body += decoder.decode(part.value, { stream: true });
    }
  } catch {
    void reader.cancel().catch(() => {});
    return null;
  } finally {
    reader.releaseLock();
  }
}

export async function studioJson(request: Request): Promise<unknown> {
  const body = await studioBody(request);
  if (body === null) return null;
  try { return JSON.parse(body); }
  catch { return null; }
}

export async function guardStudio(request: Request, permission: Parameters<typeof can>[1]): Promise<StudioActor | Response> {
  if (request.method !== "GET" && request.headers.get("origin") !== studioOrigin()) {
    return studioReply({ error: "Invalid request origin" }, 403);
  }

  const actor = await getStudioActor(request.headers);
  if (!actor) return studioReply({ error: "Sign-in required" }, 401);
  if (!can(actor, permission)) return studioReply({ error: "Access denied" }, 403);
  return actor;
}
