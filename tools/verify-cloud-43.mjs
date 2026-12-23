// Run from the project root with the server running on the specified URL.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const source = readFileSync("src/experiences/services/cloud/capacity.ts", "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext },
});
const { distribute } = await import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));
let checks = 0;
for (let traffic = 0; traffic <= 450; traffic += 10) {
  for (const outage of [false, true]) {
    for (const extra of [false, true]) {
      const { loads, count, capacity, served, excess } = distribute({ traffic, outage, extra });
      const healthy = loads.filter(n => n !== null);
      assert.equal(count, 3 - Number(outage) + Number(extra));
      assert.equal(capacity, count * 100);
      assert.equal(loads[1] === null, outage);
      assert.equal(loads[3] !== null, extra);
      assert.equal(healthy.length, count);
      assert(healthy.every(n => Number.isInteger(n) && n >= 0 && n <= 100));
      assert(Math.max(...healthy) - Math.min(...healthy) <= 1);
      assert.equal(healthy.reduce((a, b) => a + b), served);
      assert.equal(served, Math.min(traffic, capacity));
      assert.equal(excess, traffic - served);
      checks++;
    }
  }
}
console.log(checks, "traffic and server combinations passed.");

const base = new URL(process.argv[2] || "http://localhost:3000");
const route = "/services/cloud-infrastructure";
async function get(path) {
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  assert.equal(response.status, 200, path);
  return response;
}
const html = await (await get(route)).text();
for (const token of [
  "Cloud Infrastructure | BiTFORGE", 'href="#simulator"', 'id="simulator"', "Load balancer",
  "Normal traffic", "Traffic spike", "Server outage", "Your migration plan",
  'href="#project"', 'id="project"', 'name="message"', "/services/cloud.webp",
]) assert(html.includes(token), "Missing " + token);
for (const path of ["/", "/services", "/sitemap", "/sitemap.xml", "/search?q=cloud%20infrastructure"]) {
  assert((await (await get(path)).text()).includes(route), path + " missing cloud link");
}
const art = await get("/services/cloud.webp");
assert.equal(art.headers.get("content-type"), "image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()), readFileSync("public/services/cloud.webp"));
console.log("Cloud page, image, simulator, inquiry markup and directory checks passed.");
