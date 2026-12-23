import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const source = fs.readFileSync("src/experiences/solutions/enterprise/orders.ts", "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
});
const model = {};
new Function("exports",outputText)(model);
const {orders, reconcile, naira} = model;
const expected = [
  [750000,900000,750000,150000],
  [480000,480000,300000,180000],
  [440000,880000,440000,440000],
];
assert.equal(orders.length,3);
assert.equal(new Set(orders.map(o=>o.id)).size,3);
assert.equal(naira(180000),"₦180,000");
assert.equal(naira(0),"₦0");
orders.forEach((order,i) => {
  const [delivered,billed,paid,correction] = expected[i];
  const snapshot = structuredClone(order);
  const before = {delivered,billed,paid,correction,balance:correction,matched:false};
  const after = {delivered,billed:delivered,paid:delivered,correction,balance:0,matched:true};
  for (const apply of [false,true,true,false,true,false]) {
    assert.deepEqual(reconcile(order,apply),apply ? after : before);
    assert.deepEqual(order,snapshot);
  }
});
console.log("All three orders passed balance, correction, repeat and undo checks.");
if (!process.argv[2]) process.exit(0);
async function get(path) {
  const res = await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
  assert.equal(res.status,200,path);
  return res;
}
const page = "/solutions/enterprise";
const html = await (await get(page)).text();
const destinations = ["/services/enterprise-systems","/services/automation","/services/cybersecurity","/solutions/startups"];
for(const token of ["Enterprise Solutions | BiTFORGE",'href="#review"','id="review"','href="#project"','id="project"',
  'name="email"', 'name="message"', 'href="/solutions#directory"',"/solutions/enterprise.webp",
  ...orders.map(o=>o.branch),...destinations.map(d=>'href="'+d+'"')])
  assert.ok(html.includes(token),"Missing "+token);
for(const path of destinations) await get(path);
for(const path of ["/solutions","/sitemap.xml","/search?q=enterprise"])
  assert.ok((await (await get(path)).text()).includes(page),path);
const art=await get("/solutions/enterprise.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/solutions/enterprise.webp"));
console.log("Enterprise Solutions, directory, service links, artwork, search, sitemap and enquiry markup passed.");
