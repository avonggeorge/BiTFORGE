import {withDeadline} from "./deadline";
export async function readiness(checks: readonly (() => Promise<unknown>)[], timeout = 7000): Promise<Response> {
  let ready = false;
  try {
    await withDeadline(Promise.all(checks.map(check => Promise.resolve().then(check))), timeout);
    ready = true;
  } catch { /* no private database or cache errors in public responses */ }
  return Response.json({status:ready ? "ready" : "unavailable"}, {
    status:ready ? 200 : 503,
    headers:{"Cache-Control":"no-store"},
  });
}
