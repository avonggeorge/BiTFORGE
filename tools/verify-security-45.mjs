// Run from the project root with a local server, or pass --simulation to test just the data.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const source = readFileSync("src/experiences/services/security/incidents.ts","utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext },
});
const { activity, advance, incidents, nextPending } =
  await import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));

assert.equal(incidents.length,3);
let count = 0;
for (let i = 0; i < 3; i++) {
  const readings = activity(i, 0);
  assert.equal(readings.length, 16);
  assert.equal(readings.at(-1).time,["14:20","14:15","14:05"][i]);
  for (const stage of [1,2]) {
    const timeline = activity(i,stage);
    assert.deepEqual(timeline.slice(0,16), readings);
    assert.equal(timeline.length,16+stage);
    assert(timeline.slice(16).every(point=>point.value===0));
    assert.equal(new Set(timeline.map(p=>p.time)).size, timeline.length);
  }
  for (const a of [0,1,2]) for (const b of [0,1,2]) for (const c of [0,1,2]) {
    const original = Object.freeze([a,b,c]);
    const next = advance(original,i);
    assert.deepEqual(next,original.map((s,j)=>i===j?Math.min(2,s+1):s));
    const expected = [(i+1)%3,(i+2)%3,i].find(j=>original[j]!==2) ?? -1;
    assert.equal(nextPending(original,i),expected);
    count++;
  }
}
console.log(count, "alert selections and all event histories passed.");
if (process.argv[2] === "--simulation") process.exit(0);
const base = new URL(process.argv[2] || "http://localhost:3000");
const route = "/services/cybersecurity";
async function get(path) {
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  assert.equal(response.status, 200, path);
  return response;
}
const html = await (await get(route)).text();
for (const token of [
  "Cybersecurity | BiTFORGE", 'href="#dashboard"', 'id="dashboard"', "Alert queue",
  ...incidents.map(i=>i.title), "Reset demo", "Revoke session", "Review controls",
  'href="#project"', 'id="project"', 'name="message"', "/services/security.webp",
]) assert(html.includes(token), "Missing " + token);
for (const path of ["/", "/services", "/sitemap", "/sitemap.xml", "/search?q=cybersecurity"]) {
  assert((await (await get(path)).text()).includes(route), path + " missing service link");
}
const art = await get("/services/security.webp");
assert.equal(art.headers.get("content-type"), "image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()), readFileSync("public/services/security.webp"));
console.log("Cybersecurity page, shield, dashboard, inquiry and navigation checks passed.");
