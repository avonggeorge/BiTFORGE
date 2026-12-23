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
const directory=readModule("src/components/layout/navigation/directory.ts", {
  "@/lib/pages":lib,
  "@/three/studio/revealChoreography":readModule("src/three/studio/revealChoreography.ts"),
});
const {getSolutions}=readModule("src/experiences/solutions/catalog.ts",{
  "@/lib/pages":lib, "@/components/layout/navigation/directory":directory,
});
const areas=getSolutions();
const destinations=group=>new Set(pages.filter(p=>p.group===group && p.title!==group).map(p=>p.path));
assert.equal(areas.length,6);
assert.equal(new Set(areas.map(a=>a.goal)).size,6);
assert.deepEqual(new Set(areas.map(a=>a.path)),destinations("Solutions"));
const services=new Set(areas.flatMap(a=>a.services.map(s=>s.path)));
assert.equal(services.size,9);
assert.deepEqual(services,destinations("Services"));
for(const area of areas) {
  assert.equal(area.services.length,3);
  assert.equal(new Set(area.services.map(s=>s.path)).size,3);
  assert.ok(area.summary && area.pilot && area.goal);
  for(const item of [area,...area.services]) {
    assert.match(item.colour,/^#[0-9a-f]{6}$/i);
    assert.ok(directory.searchDirectory(item.title).some(p=>p.path===item.path));
  }
}
console.log("Six unique goals, 18 service links and coverage of all nine services passed.");
if(!process.argv[2] || process.argv[2]==="--catalog") process.exit(0);
const base=new URL(process.argv[2]);
async function get(path) {
  const response=await fetch(new URL(path,base),{redirect:"manual"});
  assert.equal(response.status,200,path);
  return response;
}
const html=await (await get("/solutions")).text();
for(const token of ["Solutions | BiTFORGE",'href="#finder"','id="finder"','href="#directory"','id="directory"',
  'href="#project"','id="project"','name="message"', 'Help me choose','/solutions/ecosystem.webp',
  ...areas.map(a=>a.goal),...areas.map(a=>'href="'+a.path+'"'),...areas[0].services.map(s=>'href="'+s.path+'"')])
  assert.ok(html.includes(token),"Missing "+token);
for (const path of ["/services",...areas.map(a=>a.path),...services]) await get(path);
for(const path of ["/sitemap","/sitemap.xml","/search?q=solutions"])
  assert.ok((await (await get(path)).text()).includes("/solutions"),path);
const art=await get("/solutions/ecosystem.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/solutions/ecosystem.webp"));
console.log("Overview, directory, service and solution destinations, artwork, search, sitemaps and enquiry markup passed.");
