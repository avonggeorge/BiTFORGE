// Usage from the project root with a running site or pass --simulation to test only the rules.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const source = readFileSync("src/experiences/services/automation/workflows.ts","utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext },
});
const { evaluate, preset, triggers, validNumber } =
  await import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));

let count = 0;
for (let trigger = 0; trigger < 3; trigger++) {
  const base = preset(trigger);
  assert.equal(evaluate(base).passed,true);
  for (const rule of [0,1,2]) for (const action of [0,1,2]) {
    for (const delta of [-1,0,1]) {
      const input = { ...base, value: String(Number(base.threshold)+delta), rule, action };
      const result = evaluate(input);
      assert.equal(result.trigger,triggers[trigger].name);
      assert.equal(result.action,triggers[trigger].actions[action][0]);
      assert.equal(result.passed,[delta >= 0,delta <= 0,delta === 0][rule]);
      count++;
    }
  }
}
for (const raw of ["", " ","+2","-1","1.5","1e3","100,000","100000000","no"]) {
  assert.equal(validNumber(raw), false);
  assert.equal(evaluate({...preset(0),value:raw}), null);
  assert.equal(evaluate({...preset(0),threshold:raw}), null);
}
for (const raw of ["0","99999999"]) assert(validNumber(raw));
assert.equal(evaluate(preset(1)).comparison,"₦185,000 ≥ ₦150,000");
assert.equal(evaluate({...preset(2),value:"1"}).comparison,"1 unit ≤ 10 units");
console.log(count,"workflow tests plus validation and formatting checks passed.");
if (process.argv[2] === "--simulation") process.exit(0);
const base = new URL(process.argv[2] || "http://localhost:3000");
const route = "/services/automation";
async function get(path) {
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  assert.equal(response.status, 200, path);
  return response;
}
const html = await (await get(route)).text();
for (const token of [
  "Automation | BiTFORGE", 'href="#builder"', 'id="builder"', "Workflow builder",
  ...triggers.map(t=>t.name), "Reset demo", "Run workflow", "What we automate",
  'href="#project"', 'id="project"', 'name="message"', "/services/automation.webp",
]) assert(html.includes(token), "Missing " + token);
for (const path of ["/services", "/sitemap", "/sitemap.xml", "/search?q=automation"]) {
  assert((await (await get(path)).text()).includes(route), path + " missing service link");
}
const art = await get("/services/automation.webp");
assert.equal(art.headers.get("content-type"), "image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()), readFileSync("public/services/automation.webp"));
console.log("Automation page, illustration, workflow builder, inquiry and navigation checks passed.");
