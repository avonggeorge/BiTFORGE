// Run from the project root with Node and the existing TypeScript installation.
// Supply a running site as the first argument to also check every route over HTTP.
import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

function readModule(path, dependencies = {}) {
  const source = fs.readFileSync(path, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
  });
  const exports = {};
  const resolve = id => {
    assert.ok(Object.hasOwn(dependencies, id), "Unknown dependency " + id);
    return dependencies[id];
  };
  new Function("exports","require",outputText)(exports, resolve);
  return exports;
}

const pages = JSON.parse(fs.readFileSync("src/content/pages.json", "utf8"));
const lib = { pages, getPage: path => {
  const page=pages.find(p=>p.path===path);
  assert.ok(page,"Unknown route "+path);
  return page;
}};
const {getProducts}=readModule("src/experiences/products/catalog.ts",{"@/lib/pages":lib});
const {modules,connections}=getProducts();
const all=[...modules,...connections];
assert.equal(modules.length,5);
assert.equal(connections.length,2);
assert.deepEqual(new Set(all.map(p=>p.path)),new Set(pages.filter(p=>p.group==="Products" && p.path!=="/products").map(p=>p.path)));
assert.equal(new Set(all.map(p=>p.id)).size,7);
for (const item of modules) {
  assert.equal(item.examples.length,2);
  assert.ok(item.role);
  for (const step of item.examples) {
    assert.ok(step.heading && step.explanation);
    assert.equal(new Set(step.labels).size,3);
    assert.ok(step.labels.every(Boolean));
  }
}
assert.equal(new Set(modules.flatMap(p=>p.examples.map(e=>e.heading))).size,10);
console.log("Five concepts, ten scenario steps and seven distinct product destinations passed.");
if(!process.argv[2]) process.exit(0);
async function get(path) {
  const response=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
  assert.equal(response.status,200,path);
  return response;
}
const html=await (await get("/products")).text();
for(const token of ["Products | BiTFORGE",'href="#explorer"','id="explorer"','href="#project"','id="project"',
  'name="email"','name="message"',"Help me choose","fictional data","Branch outage","Cloud cost spike",
  "/products/stack.webp",...all.map(p=>'href="'+p.path+'"'),...all.map(p=>p.title)])
  assert.ok(html.includes(token),"Missing "+token);
for(const item of all)await get(item.path);
for(const path of ["/sitemap","/sitemap.xml","/search?q=products"])
  assert.ok((await (await get(path)).text()).includes("/products"),path);
const art=await get("/products/stack.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/products/stack.webp"));
console.log("Products overview, seven linked routes, search, sitemaps, enquiry markup and artwork passed.");
