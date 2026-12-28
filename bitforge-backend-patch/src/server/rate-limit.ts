import { createClient } from "redis";
import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { withDeadline } from "./deadline";

type Client = ReturnType<typeof createClient>;
let client: Client | undefined;
let connection: Promise<unknown> | undefined;

function release(current: Client) {
  if (client === current) { client = undefined; connection = undefined; }
  if (current.isOpen) void current.disconnect().catch(() => {});
}
async function getClient() {
  const secret = process.env.RATE_LIMIT_SECRET;
  if (!secret || secret.length < 32 || !process.env.REDIS_URL) throw Error("Rate limiter not configured");
  if (!client) {
    const current = createClient({url: process.env.REDIS_URL, disableOfflineQueue: true,
      socket: {connectTimeout: 3000, reconnectStrategy: false}});
    current.on("error", () => {});
    client = current;
    connection = current.connect();
  }
  const current = client;
  try {
    await withDeadline(connection!, 3500);
    if (!current.isReady) throw Error("Rate limiter unavailable");
    return current;
  } catch (err) {
    release(current);
    throw err;
  }
}
async function runRedis<T>(operation: (current: Client) => Promise<T>) {
  const current = await getClient();
  try {
    return await withDeadline(operation(current), 3000);
  } catch (err) {
    release(current);
    throw err;
  }
}
export async function checkRedis() {
  if (await runRedis(current => current.ping()) !== "PONG") throw Error("Unexpected Redis reply");
}
export async function limit(req: Request, scope: string) {
  const secret = process.env.RATE_LIMIT_SECRET;
  if (!secret || secret.length < 32) throw Error("Rate limiter not configured");
  // Only trust this header behind a controlled ingress that overwrites client-supplied values.
  const forwarded = process.env.TRUST_PROXY_HEADERS === "true" ? req.headers.get("x-forwarded-for")?.trim() : undefined;
  const identity = forwarded && isIP(forwarded) ? forwarded : "unknown";
  const key = "bf:" + scope + ":" + createHmac("sha256", secret).update(identity).digest("hex");
  const count = await runRedis(current => current.eval(
    "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],60) end; return n",
    {keys:[key], arguments:[]},
  ));
  if (typeof count !== "number" || !Number.isSafeInteger(count) || count < 1) throw Error("Invalid Redis result");
  return count <= 10;
}
