import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const input=fs.readFileSync("src/experiences/technology/generative/draft.ts","utf8");
const { outputText }=ts.transpileModule(input,{
  compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}
});
const model={};
new Function("exports",outputText)(model);
const {tickets,guides,continuations,compose,canExport,exportReview}=model;
const valid={
  V01:/^You (can|may) use your voucher on (one|a single) device at a time\.$/,
  V02:/^(Sign|Log) out from your phone before (you sign|signing) in on your laptop\.$/,
  W01:/^(Reconnect to|Rejoin) the Campus Wi-Fi network and (open|launch) a browser\.$/,
  W02:/^If the (page|portal) still won’t load, (tell|give) the help desk your building and device type\.$/,
  P01:/^(Give|Send) the billing desk both transaction references and (leave out|never include) your PIN\.$/
};
for(const guide of Object.values(guides)){
  const outputs=continuations(guide.examples).map(line=>line.words.join(" "));
  assert.equal(outputs.length,4);
  assert.equal(new Set(outputs).size,4);
  for(const example of guide.examples) assert.ok(outputs.includes(example));
  for(const output of outputs) assert.match(output,valid[guide.code]);
}
assert.deepEqual(tickets.map(t=>compose(t,[]).map(s=>s.guide.code)),[["V01","V02"],["W01","W02"],["P01"],[]]);
let states=0,downloads=0;
for(const [i,ticket] of tickets.entries()){
  const n=ticket.sources.length;
  for(let code=0;code<4**n;code++){
    const versions=ticket.sources.map((_,k)=>Math.floor(code/4**k)%4);
    const lines=compose(ticket,versions);
    for(const [j,line] of lines.entries()){
      assert.equal(line.number,j+1);
      assert.equal(line.options.length,2);
      assert.equal(line.variants,4);
      assert.ok(line.text.startsWith(line.prefix+" "+line.selected+" "));
      for(const [k,word] of line.options.entries()){
        const next=versions.slice();
        next[j]=line.versions[k];
        assert.ok(next[j]>=0&&next[j]<4);
        const updated=compose(ticket,next);
        assert.equal(updated[j].selected,word);
        assert.equal(updated[j].prefix,line.prefix);
        assert.equal(updated[1-j]?.text,lines[1-j]?.text);
      }
    }
    for(let mask=0;mask<2**n;mask++){
      const checked=lines.filter((_,j)=>mask&(1<<j)).map(line=>line.number);
      const allowed=i<2&&checked.length===2;
      assert.equal(canExport(ticket,checked),allowed);
      const file=exportReview(ticket,versions,checked);
      if(allowed){
        downloads++;
        assert.ok(file.includes(ticket.question));
        for(const line of lines) {
          assert.ok(file.includes(line.text+" ["+line.number+"]"));
          assert.ok(file.includes(line.guide.text));
        }
      } else assert.equal(file,"");
      states++;
    }
  }
}
assert.equal(states,137);
assert.equal(downloads,32);
console.log("20 sentences, 137 review states and 32 complete exports passed. Partial and missing guidance blocked.");
if(!process.argv[2]) process.exit(0);
async function get(path){
  const res=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
  assert.equal(res.status,200,path);
  return res;
}
const route="/technology/generative-ai";
const artwork=route+".webp";
const html=(await (await get(route)).text()).replaceAll("<!-- -->","");
for(const token of ["Generative AI | BiTFORGE","Choose the next word","V01","V02","Double charge","Outage update",
  "Download reply",'href="#method"','id="method"','id="draft"','href="#draft"','name="email"','name="message"',artwork])
  assert.ok(html.includes(token),"Missing "+token);
for(const path of ["/technology","/technology/machine-learning","/technology/cloud-computing","/products/bitai"]){
  assert.ok(html.includes('href="'+path+'"'),path);
  await get(path);
}
for(const path of ["/search?q=generative","/sitemap","/technology","/technology/machine-learning"]){
  const page=await (await get(path)).text();
  assert.ok(page.includes('href="'+route+'"'),path);
}
assert.ok((await (await get("/sitemap.xml")).text()).includes(route));
const art=await get(artwork);
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public"+artwork));
console.log("Generative AI, artwork, enquiry markup, related routes, search and sitemaps passed.");
