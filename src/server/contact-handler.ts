import { contactSchema, contactRawLimit, type ContactPayload } from "@/lib/contact-contract";

const byteLimit = contactRawLimit * 4;
const reply = (status: number, body: object, headers: Record<string,string> = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

type Dependencies = {
  enabled: boolean;
  rateLimit: (request: Request) => Promise<boolean>;
  store: (payload: ContactPayload, submissionKey?: string) => Promise<{ id: string } | null | void>;
};

export async function handleContact(request: Request, deps: Dependencies): Promise<Response> {
  if (!deps.enabled) return reply(503, { error: "Inquiries unavailable" });
  try {
    if (!await deps.rateLimit(request)) return reply(429, { error: "Rate limited" }, { "Retry-After": "60" });
  } catch {
    return reply(503, { error: "Unable to submit" });
  }
  const submissionKey = request.headers.get("idempotency-key")?.toLowerCase();
  if (submissionKey !== undefined && !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(submissionKey))
    return reply(400, { error: "Invalid submission key" });
  if (request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== "application/json")
    return reply(400, { error: "Expected JSON" });
  const length = request.headers.get("content-length");
  if (length !== null && Number(length) > byteLimit) return reply(413, { error: "Too large" });
  if (!request.body) return reply(400, { error: "Invalid input" });
  const reader = request.body.getReader();
  let raw = "", bytes = 0;
  try {
    const decoder = new TextDecoder("utf-8", { fatal: true });
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > byteLimit) {
        void reader.cancel().catch(() => {});
        return reply(413, { error: "Too large" });
      }
      raw += decoder.decode(value, { stream: true });
      if (raw.length > contactRawLimit) {
        void reader.cancel().catch(() => {});
        return reply(413, { error: "Too large" });
      }
    }
    raw += decoder.decode();
  } catch {
    void reader.cancel().catch(() => {});
    return reply(400, { error: "Invalid input" });
  } finally {
    reader.releaseLock();
  }
  if (raw.length > contactRawLimit) return reply(413, { error: "Too large" });
  let parsed: unknown;
  try { parsed = JSON.parse(raw); }
  catch { return reply(400, { error: "Invalid input" }); }
  const result = contactSchema.safeParse(parsed);
  if (!result.success) return reply(400, { error: "Invalid input" });
  try {
    const receipt = await deps.store(result.data, submissionKey);
    if (receipt === null) return reply(409, { error: "Submission key already used" });
    if (submissionKey && !receipt) return reply(503, { error: "Unable to submit" });
    return reply(201, submissionKey && receipt
      ? { ok: true, reference: receipt.id }
      : { ok: true });
  } catch {
    return reply(503, { error: "Unable to submit" });
  }
}
