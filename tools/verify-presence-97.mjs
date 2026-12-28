import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/company/presence/presence.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
assert.deepEqual(m.regions.map(r=>r.id),["africa","europe","middle-east","asia-pacific","americas"]);
const a=m.direction(m.origin.lat,m.origin.lon);
function close(x,y){assert.ok(Math.abs(x-y)<1e-8,`${x} vs ${y}`);}
for(const r of m.regions){
 const b=m.direction(r.lat,r.lon),f=m.focus(r);
 close(Math.hypot(...b),1);
 const midpoint=m.projection(m.arcPoint(a,b,.5),f.lon,f.lat);
 close(midpoint[0],0);close(midpoint[1],0);close(midpoint[2],1);
 for(let i=0;i<=80;i++){const t=i/80,p=m.arcPoint(a,b,t),v=m.projection(p,f.lon,f.lat);close(Math.hypot(...p),1);close(Math.hypot(...v),1);assert.ok(v[2]>0);}
 m.arcPoint(a,b,0).forEach((v,i)=>close(v,a[i]));
 m.arcPoint(a,b,1).forEach((v,i)=>close(v,b[i]));
 assert.equal(r.priorities.length,3);
 assert.equal(r.status,r.id==="africa"?"Starting point":"Prospective collaboration");
}
console.log("405 great-circle samples verified: finite unit vectors, accurate endpoints, visible routes and centered regional focus.");
if(!process.argv[2])process.exit(0);
async function get(path){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await(await get("/company/global-presence")).text();
for(const token of ['Global Presence | BiTFORGE','id="regions"','aria-label="Regional perspectives"','id="presence-detail"','aria-pressed="true"','Pause motion','not live coverage','do not represent confirmed offices','/models/ecosystem/earth-static.png'])assert.ok(html.includes(token),token);
for(const r of m.regions){assert.ok(html.includes(r.name));await get(r.href);}
for(const path of ["/company","/company/partnerships","/company/mission-vision","/contact/contact-us","/contact/global-offices","/contact/partnership-inquiry","/resources"]){assert.ok(html.includes('href="'+path+'"'),path);await get(path);}
for(const path of ["/company","/company/partnerships","/sitemap","/search?q=global%20presence"])assert.ok((await(await get(path)).text()).includes('href="/company/global-presence"'),path);
assert.ok((await(await get("/sitemap.xml")).text()).includes("/company/global-presence"));
for(const path of ["/models/ecosystem/earth-mask.png","/models/ecosystem/earth-static.png"])assert.equal((await get(path)).headers.get("content-type"),"image/png");
console.log("Global presence route, regions, existing globe images, destinations, search and sitemap passed.");
