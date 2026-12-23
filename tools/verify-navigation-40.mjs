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
const { sections, chapters, childrenOf, directory, searchDirectory } =
  readModule("src/components/layout/navigation/directory.ts", {
    "@/lib/pages": {pages},
    "@/three/studio/revealChoreography": readModule("src/three/studio/revealChoreography.ts")
  });
const paths = new Set(directory.map(d => d.path));
assert.equal(paths.size, directory.length, "Duplicate navigation destination");
const reachable = sections.flatMap(s => [s, ...childrenOf(s.group)]);
for (const p of [...pages, ...chapters]) {
  assert.ok(reachable.some(r=>r.path===p.path), "Unreachable " + p.path);
  assert.ok(searchDirectory(p.title).some(r=>r.path===p.path), "Missing search result " + p.title);
}
assert.equal(chapters.length, 6);
for (const [input,path] of Object.entries({
  "network infrastructure":"/services/network-infrastructure",
  " IT operations ":"/services/managed-services",
  "Start a project":"/contact/request-demo",
  "the invitation":"/#forge-6",
  "cloud infrastructure":"/services/cloud-infrastructure",
  "AI":"/services/artificial-intelligence",
  "privacy policy":"/privacy-policy"
})) {
  assert.equal(searchDirectory(input)[0]?.path,path,input);
}
for(const input of ["   ","??","nonexistentstringzxq"]) assert.equal(searchDirectory(input).length,0);
console.log(pages.length,"pages,", sections.length,"sections,",chapters.length,"chapters. Directory checks passed.");
if(process.argv[2]) {
  const base = new URL(process.argv[2]);
  const urls = [...paths].filter(p=>!p.includes("#"));
  for (let i=0; i<urls.length; i+=5) {
    await Promise.all(urls.slice(i,i+5).map(async p=>{
      const response = await fetch(new URL(p,base), {redirect:"manual"});
      assert.equal(response.status,200,p);
      const html = await response.text();
      assert.ok(html.includes('id="bf-explore"'),"Missing Explore on "+p);
      if(p==="/") for (const chapter of chapters)
        assert.ok(html.includes('id="'+chapter.path.slice(2)+'"'), chapter.path);
    }));
  }
  console.log(urls.length,"routes responded with 200. All chapter anchors found.");
}
