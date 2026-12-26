import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/company/company.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
const {disciplines,companyPages}=m;
assert.deepEqual(disciplines.map(d=>d.title),["Connect","Build","Operate"]);
assert.deepEqual(disciplines.map(d=>d.href),["/services/network-infrastructure","/services/software-engineering","/services/managed-services"]);
assert.equal(new Set(companyPages.map(p=>p.href)).size,7);
assert.equal(companyPages.length,7);
if(!process.argv[2])process.exit(0);
async function get(path){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await(await get("/company")).text();
for(const token of ['Company | BiTFORGE','id="engineering"','href="#engineering"','Conceptual engineering studio','aria-pressed="true"','href="/contact/contact-us"','/company/overview.webp'])assert.ok(html.includes(token),token);
for(const p of companyPages){assert.ok(html.includes('href="'+p.href+'"'),p.href);await get(p.href);}
for(const d of disciplines)await get(d.href);
for(const route of ["/contact/contact-us","/services","/industries"])await get(route);
assert.ok((await(await get("/sitemap")).text()).includes('href="/company"'));
assert.ok((await(await get("/sitemap.xml")).text()).includes("/company"));
const art=await get("/company/overview.webp");assert.equal(art.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/company/overview.webp"));
console.log("Company overview, seven company routes, three discipline destinations, contact, artwork and sitemap passed.");
