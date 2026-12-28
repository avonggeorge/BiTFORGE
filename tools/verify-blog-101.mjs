import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/resources/blog/articles.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
const slugs=m.articles.map(a=>a.slug);
assert.equal(new Set(slugs).size,6);
assert.equal(m.featured.slug,slugs[0]);
assert.equal(m.getArticle("not-an-article"),undefined);
assert.equal(m.filterArticles("","all").length,6);
let filterCases=0;
for(const topic of m.topics)for(const a of m.articles){
 const matches=m.filterArticles(a.title,topic.id);
 assert.equal(matches.some(b=>a.slug===b.slug),topic.id==="all"||a.topic===topic.id);
 assert.ok(matches.every(b=>topic.id==="all"||b.topic===topic.id));
 filterCases++;
}
const extras=[
 ["  DIGITAL   TWINS  ","all",["digital-twins-with-purpose"]],
 [" human judgment ","intelligence",["intelligent-systems-human-judgment"]],
 ["cybersecurity","security",["trust-is-an-architectural-decision"]],
 ["cybersecurity","software",[]],
 ["noresult_123","all",[]],
 ["2036","all",["infrastructure-of-tomorrow","digital-twins-with-purpose"]],
 ["","operations",["operations-as-an-engineering-discipline"]],
];
for(const [q,t,expected] of extras){assert.deepEqual(m.filterArticles(q,t).map(a=>a.slug),expected);filterCases++;}
for(const a of m.articles){
 assert.equal(m.getArticle(a.slug),a);
 assert.ok(a.sections.length===3);
 assert.equal(new Set(a.sections.map(s=>s.id)).size,3);
 assert.ok(a.sections.every(s=>s.paragraphs.length===2));
 assert.ok(m.readingMinutes(a)>=2);
 assert.ok(fs.existsSync("public"+a.image));
 assert.equal(m.articlePath(a.slug),"/resources/blog/"+a.slug);
}
console.log(filterCases+" article filter combinations and six complete article/reading-time checks passed.");
if(!process.argv[2])process.exit(0);
async function get(path,status=200){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,status,path);return r;}
const html=await(await get("/resources/blog")).text();
for(const token of ['Blog | BiTFORGE','id="articles"','aria-label="Filter articles by topic"','id="journal-query"','Read the feature','2036 concept illustration','role="status"','href="/resources/case-studies"'])assert.ok(html.includes(token),token);
const sitemap=await(await get("/sitemap.xml")).text();
const sitePage=await(await get("/sitemap")).text();
for(const a of m.articles){
 const path=m.articlePath(a.slug);
 assert.ok(html.includes('href="'+path+'"'),path);
 const body=await(await get(path)).text();
 assert.ok(body.includes('id="article-title"'));
 assert.ok(body.includes(a.title));
 assert.ok(body.includes('aria-label="Article contents"'));
 assert.ok(body.includes('id="takeaway"'));
 for(const s of a.sections){assert.ok(body.includes('id="'+s.id+'"'));assert.ok(body.includes('href="#'+s.id+'"'));}
 assert.ok(body.includes('href="'+a.related+'"'));await get(a.related);
 assert.ok(body.includes('href="/resources/blog#articles"'));
 assert.ok(sitemap.includes(path));assert.ok(sitePage.includes('href="'+path+'"'));
 assert.equal((await get(a.image)).headers.get("content-type"),"image/webp");
}
await get("/resources/blog/definitely-not-an-article",404);
await get("/resources/case-studies");
console.log("Blog index, six static readers, contents anchors, media, related links, two sitemaps and unknown article 404 passed.");
