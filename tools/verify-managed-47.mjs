// Run from the project root with --simulation or the URL of a running BiTFORGE site.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const source = readFileSync("src/experiences/services/managed/incident.ts","utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext },
});
const { transition, initial, snapshot } =
  await import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));

let count = 0;
for (const scenario of ["available", "congested"]) {
  const radio = scenario === "available";
  const other = radio ? "congested" : "available";
  let state = transition(initial,scenario);
  let history = [];
  for (let stage=0; stage<4; stage++) {
    const view = snapshot(state);
    assert.deepEqual(state, {scenario,stage});
    assert.equal(view.active,stage<2 ? "none" : radio ? "radio" : "fibre");
    assert.equal(view.fibre,!radio && stage>=2 ? "Connected" : "Offline");
    assert.equal(view.apps,["Unreachable","Unreachable","Test needed","Verified"][stage]);
    assert.equal(view.backup,stage===0 ? "Standby" : !radio ? "Congested" : stage===1 ? "Ready" : "Connected");
    assert.equal(view.action,["Test backup link",radio ? "Switch to radio" : "Escalate to provider","Verify access","Replay incident"][stage]);
    history = [...history,view.event];
    assert.deepEqual(view.history, history);
    assert.deepEqual(transition(state,"reset"), {scenario:"available",stage:0});
    assert.deepEqual(transition(state,scenario), {scenario,stage});
    assert.deepEqual(transition(state,other), {scenario:other,stage:0});
    state = transition(state,"advance");
    assert.deepEqual(state,{scenario,stage:(stage+1)%4});
    count+=4;
  }
  assert.deepEqual(snapshot(state).history, snapshot(initial).history);
}
console.log(count,"transitions passed across both outages, including replay, reset and scenario changes.");
if (process.argv[2] === "--simulation") process.exit(0);

const base = new URL(process.argv[2] || "http://localhost:3000");
const route = "/services/managed-services";
async function get(path) {
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  assert.equal(response.status, 200, path);
  return response;
}
const html = await (await get(route)).text();
for (const token of [
  "Managed Services | BiTFORGE", 'href="#desk"', 'id="desk"', "Operations desk",
  "Primary fibre","Backup radio","Test backup link","Reset demo","What we manage",
  'href="#project"', 'id="project"', 'name="message"', "/services/managed.webp",
]) assert(html.includes(token), "Missing " + token);
for (const path of ["/services", "/sitemap", "/sitemap.xml", "/search?q=managed"]) {
  assert((await (await get(path)).text()).includes(route), path + " missing service link");
}
const art = await get("/services/managed.webp");
assert.equal(art.headers.get("content-type"), "image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()), readFileSync("public/services/managed.webp"));
console.log("Managed Services page, artwork, map, enquiry form and navigation checks passed.");
