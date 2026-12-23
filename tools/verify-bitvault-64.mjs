import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const source = fs.readFileSync("src/experiences/products/bitvault/records.ts", "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
});
const model = {};
new Function("exports",outputText)(model);
const {cases, roles, preview} = model;
assert.deepEqual(roles, ["Operations","Finance","Audit"]);
assert.deepEqual(cases.map(c=>c.id),["NET-042","QA-016"]);
const expected = [
  [[0,1,2,3],[],[0,1,3]],
  [[0,1,2,3],[0,1,3],[0,1,3]]
];
for (const [i,record] of cases.entries()) {
  const times = record.entries.map(e=>e.time);
  assert.equal(new Set(times).size,4);
  assert.deepEqual(times, [...times].sort());
  for (const [j,role] of roles.entries()) {
    const result = preview(record,role);
    const allowed = expected[i][j];
    assert.deepEqual(result.entries,allowed.map(n=>record.entries[n]));
    if (!allowed.length) {
      assert.equal(result.text,null);
      continue;
    }
    assert.ok(result.text.includes("FICTIONAL SAMPLE"));
    assert.ok(result.text.includes(record.id+" · "+role) || result.text.includes(record.name+" · "+role));
    for (const [n,item] of record.entries.entries()) {
      assert.equal(result.text.includes(item.body),allowed.includes(n));
      assert.equal(result.text.includes(item.title),allowed.includes(n));
    }
    for (const item of cases[1-i].entries) assert.ok(!result.text.includes(item.body));
  }
  assert.equal(preview(record,"Unknown").text,null);
}
assert.match(preview(cases[0],"Audit").text,/BF-1042/);
assert.match(preview(cases[1],"Finance").text,/₦24,000/);
assert.doesNotMatch(preview(cases[1],"Finance").text,/QA-01,/);
console.log("Eight records, six case and role combinations, export contents and unknown roles passed.");
if(!process.argv[2])process.exit(0);
async function get(path) {
  const res=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
  assert.equal(res.status,200,path);
  return res;
}
const page="/products/bitvault";
const html=await (await get(page)).text();
for(const token of ["BitVault | BiTFORGE",'href="#records"','id="records"','href="#project"','id="project"','href="#access"','id="access"',
  'name="email"','name="message"','href="/products#explorer"','href="/products/bitflow"','/products/bitvault.webp',
  ...roles, ...cases.map(c=>c.name), ...cases[0].entries.map(e=>e.title)])
  assert.ok(html.includes(token),"Missing "+token);
for(const url of ["/products/bitflow",...cases.map(c=>c.href)]) await get(url);
for(const path of ["/products","/products/bitcloud","/sitemap.xml","/search?q=bitvault"])
  assert.ok((await (await get(path)).text()).includes(page),path);
const art=await get("/products/bitvault.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/products/bitvault.webp"));
console.log("BitVault timeline, links, artwork, enquiry markup, search and sitemap passed.");
