import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
function load(file,req){const m={};const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/careers/"+file+".ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});new Function("exports","require",outputText)(m,req);return m;}
const p=load("positions"),v=load("vacancies",s=>{assert.equal(s,"./positions");return p;});
assert.equal(p.roleProfiles.length,6);
assert.equal(new Set(p.roleProfiles.map(x=>x.slug)).size,6);
for(const x of p.roleProfiles){assert.equal(p.getProfile(x.slug),x);assert.equal(x.scope.length,4);assert.equal(x.capabilities.length,4);assert.ok(fs.existsSync("public"+x.image));assert.ok(x.evidence&&x.exercise);const t=p.profileText(x);for(const s of [x.title,x.family,x.level,x.exercise,x.evidence,"Not a vacancy"])assert.ok(t.includes(s));}
assert.equal(p.getProfile("unknown"),undefined);
let checks=0;
for(const family of ["All disciplines",...p.families])for(const level of ["All levels",...p.levels])for(const query of ["","routing","cloud","API","not-a-match","  Python ","security","workflow"]){
 const results=p.searchProfiles({family,level,query});for(const x of results){assert.ok(family==="All disciplines"||x.family===family);assert.ok(level==="All levels"||x.level===level);}
 assert.deepEqual(results,p.roleProfiles.filter(x=>(family==="All disciplines"||x.family===family)&&(level==="All levels"||x.level===level)&&query.trim().toLowerCase().split(/\s+/).filter(Boolean).every(t=>[x.title,x.family,x.level,x.description,...x.capabilities,...x.scope,...x.keywords].join(" ").toLowerCase().includes(t))));checks++;
}
assert.equal(v.publishedVacancies().length,0);
const fixture={id:"test",title:"Example",family:p.families[0],level:p.levels[0],location:"Example",employmentType:"Example",description:"Fixture only",responsibilities:["One"],requirements:["Two"],applicationUrl:"https://example.com/role",status:"published",approved:true};
assert.ok(v.isPublishable(fixture));
for(const change of [{approved:false},{status:"draft"},{status:"closed"},{applicationUrl:"http://example.com"},{applicationUrl:"javascript:alert(1)"},{applicationUrl:"https://user:pwd@example.com"},{title:" "},{requirements:[]},{responsibilities:[" "]}])assert.equal(v.isPublishable({...fixture,...change}),false);
assert.equal(v.searchVacancies({...p.emptyFilters,query:"fixture"},[fixture]).length,1);
assert.equal(v.searchVacancies({...p.emptyFilters,query:"unmatched"},[fixture]).length,0);
console.log(checks+" filter combinations, six role profiles, downloads and vacancy publication safeguards passed.");
if(process.argv[2]){
 const base=process.argv[2];async function page(path){const r=await fetch(base+path);assert.equal(r.status,200,path);return r.text();}
 const index=await page("/careers/open-positions"),xml=await page("/sitemap.xml"),html=await page("/sitemap");
 for(const s of ["No verified vacancies currently published.","Explore role profiles","/careers/talent-gateway.webp","/careers#career-interest","/careers/internship"])assert.ok(index.includes(s),s);
 const hero=await fetch(base+"/careers/talent-gateway.webp");assert.equal(hero.status,200);assert.equal(hero.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await hero.arrayBuffer()),fs.readFileSync("public/careers/talent-gateway.webp"));
 for(const x of p.roleProfiles){const path=p.profilePath(x.slug);for(const s of [index,xml,html])assert.ok(s.includes(path),path);const detail=await page(path);for(const s of [x.title,"It is not a vacancy","Download role profile",x.scope[0],x.capabilities[0],x.related])assert.ok(detail.includes(s.replaceAll("&","&amp;")),s);assert.ok((await page("/search?q="+encodeURIComponent(x.title))).includes(path));await page(x.related);assert.equal((await fetch(base+x.image)).status,200);}
 assert.equal((await fetch(base+p.profilePath("unknown"))).status,404);
 console.log("Index, six detail routes, artwork, links, global search, both sitemaps and unknown profile 404 passed.");
}
