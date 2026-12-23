// From the project root, run with the URL of a running development or production server.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const source = readFileSync("src/experiences/services/ai/models.ts","utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext },
});
const { classify, teams, manual, searchManual, historyMs, limitMs, isSpike } =
  await import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));

for (const team of teams) {
  for (const input of [...team.tickets, team.sample]) {
    const result = classify(input);
    assert.equal(result.suggestion?.name, team.name, input);
    assert(result.matches.every(m => m.score >= 0 && m.score <= 1));
  }
}
for (const input of ["","?","I need help", "lunch menu", "password payment", "login payment failed"]) {
  assert.equal(classify(input).suggestion, null, input);
}
for (const [issue, team] of [["My Wi-Fi is slow","Network operations"],["I forgot my PASSWORD","Account support"],["Where is my refund?","Billing"]]) {
  assert.equal(classify(issue).suggestion?.name,team);
}
for (const doc of manual) {
  for (const q of [doc.question, doc.title]) assert.equal(searchManual(q)[0].section,doc.section);
}
for (const q of ["","holiday flights","to be or not to be","??"]) assert.deepEqual(searchManual(q),[]);
assert.equal(searchManual("backup")[0].section,"02");
assert.equal(searchManual("wifi password").length,2);
assert.equal(historyMs.length,24);
assert.equal(limitMs,47);
for (let ms=10;ms<=140;ms++) assert.equal(isSpike(ms),ms>47);
console.log("Routing, human review, handbook retrieval and 131 latency readings passed.");
if (process.argv[2] === "--models") process.exit(0);

const base = new URL(process.argv[2] || "http://localhost:3000");
const route = "/services/artificial-intelligence";
async function get(path) {
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  assert.equal(response.status, 200, path);
  return response;
}
const html = await (await get(route)).text();
for (const token of [
  "Artificial Intelligence | BiTFORGE", 'href="#demos"', 'id="demos"', "Suggested team",
  "Ticket routing", "Latency check", "Document search", "From pilot to production",
  'href="#project"', 'id="project"', 'name="message"', "/services/intelligence.webp",
]) assert(html.includes(token), "Missing " + token);
for (const path of ["/", "/services", "/sitemap", "/sitemap.xml", "/search?q=artificial%20intelligence"]) {
  assert((await (await get(path)).text()).includes(route), path + " missing AI link");
}
const art = await get("/services/intelligence.webp");
assert.equal(art.headers.get("content-type"), "image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()), readFileSync("public/services/intelligence.webp"));
console.log("AI page, illustration, demo markup, inquiry form and navigation checks passed.");
