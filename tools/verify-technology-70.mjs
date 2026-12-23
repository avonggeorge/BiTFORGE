import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const source = fs.readFileSync("src/experiences/technology/overview.ts", "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
});
const model = {};
new Function("exports",outputText)(model);
const {groups, topics, filterTopics, defaults, simulate}=model;
assert.deepEqual(defaults,{primary:true,backup:false,switchB:true});
const slugs=topics.map(t=>t.slug);
assert.equal(new Set(slugs).size,8);
assert.deepEqual(groups.map(g=>filterTopics(g).length),[8,3,3,2]);
assert.deepEqual(groups.slice(1).flatMap(g=>filterTopics(g).map(t=>t.slug)).sort(),[...slugs].sort());
const pages=JSON.parse(fs.readFileSync("src/content/pages.json","utf8"));
const destinations=pages.filter(p=>p.group==="Technology" && p.path!=="/technology");
assert.deepEqual(destinations.map(d=>d.path).sort(),slugs.map(s=>"/technology/"+s).sort());
for (const primary of [true,false]) for (const backup of [true,false]) for (const switchB of [true,false]) {
  const state=simulate({primary,backup,switchB});
  assert.equal(state.route, primary?"Primary":backup?"Backup":"Offline");
  assert.equal(state.local,switchB?10:5);
  assert.equal(state.internet,primary||backup?state.local:0);
  assert.ok(slugs.includes(state.insight.topic));
  assert.ok(state.insight.title && state.insight.note);
}
console.log("All eight network states, directory routes and four filters passed.");
if (!process.argv[2]) process.exit(0);
async function get(path) {
  const res=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
  assert.equal(res.status,200,path);
  return res;
}
const html=await (await get("/technology")).text();
for (const token of ["Technology | BiTFORGE","Campus Wi-Fi","Reset network",'href="#topics"','id="topics"','href="#lab"','id="lab"',
  'href="#project"','id="project"','name="email"','name="message"','href="/products"','/technology/overview.webp',
  ...destinations.map(d=>d.title)]) assert.ok(html.includes(token),"Missing "+token);
const sitemap=await (await get("/sitemap.xml")).text();
for (const page of destinations) {
  assert.ok(html.includes('href="'+page.path+'"'),page.path);
  assert.ok(sitemap.includes(page.path),page.path);
  assert.ok((await (await get(page.path)).text()).includes(page.title),page.title);
}
for (const path of ["/products/integrations","/search?q=technology","/sitemap"])
  assert.ok((await (await get(path)).text()).includes('href="/technology"'),path);
const art=await get("/technology/overview.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/technology/overview.webp"));
console.log("Technology, all eight detail pages, artwork, form markup, search, navigation and sitemaps passed.");
