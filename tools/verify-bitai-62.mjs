import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const source = fs.readFileSync("src/experiences/products/bitai/analysis.ts", "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
});
const model = {};
new Function("exports",outputText)(model);
const {samples,teams,assess,brief}=model;
assert.equal(samples.length,3);
assert.equal(teams.length,4);
assert.equal(samples[0].report,samples[1].report);
assert.notEqual(samples[0].team,samples[1].team);
let drafts=0;
for (const [index,sample] of samples.entries()) {
  assert.ok(teams.includes(sample.team));
  assert.equal(sample.sources.length,3);
  for(let mask=0;mask<8;mask++) {
    const selected=[0,1,2].filter(i=>mask & (1<<i));
    const result=assess(index,selected);
    assert.deepEqual(result,assess(index,[...selected].reverse()));
    assert.equal(result.ready,(mask&3)===3);
    assert.equal(result.evidence.length,selected.length);
    assert.equal(result.missing.length===0,result.ready);
    assert.equal(result.heading===sample.hypothesis,result.ready);
    assert.ok(result.explanation && !result.explanation.includes("undefined"));
    for (const team of teams) {
      const text=brief(index,selected,team);
      assert.equal(Boolean(text),result.ready);
      if (text) {
        assert.ok(text.includes("For "+team+"\n"));
        for(const token of [sample.report,sample.hypothesis,sample.followUp])assert.ok(text.includes(token));
        sample.sources.forEach(([name,fact],i)=>assert.equal(text.includes(name+" — "+fact),selected.includes(i)));
      }
      drafts++;
    }
  }
}
assert.equal(assess(0,[]).heading,assess(1,[]).heading);
assert.match(assess(1,[0]).heading,/unlikely/);
assert.match(assess(2,[0,1,2]).explanation,/unchanged rate/);
console.log("24 evidence combinations and",drafts,"handoff checks passed.");
if(!process.argv[2])process.exit(0);
async function get(path) {
  const res=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
  assert.equal(res.status,200,path);
  return res;
}
const page="/products/bitai";
const html=await (await get(page)).text();
for(const token of ["BitAI | BiTFORGE",'href="#analysis"','id="analysis"','href="#project"','id="project"',
  'name="email"','name="message"','href="/products#explorer"','href="/products/bitcloud"','/products/bitai.webp',
  'href="/services/artificial-intelligence"',"Review handoff","No live AI model",...samples.map(s=>s.name)])
  assert.ok(html.includes(token),"Missing "+token);
for(const url of ["/products/bitcloud","/services/artificial-intelligence"]) await get(url);
for(const path of ["/products","/sitemap.xml","/search?q=bitai"])
  assert.ok((await (await get(path)).text()).includes(page),path);
const art=await get("/products/bitai.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/products/bitai.webp"));
console.log("BitAI page, example controls, artwork, links, enquiry markup, search and sitemap passed.");
