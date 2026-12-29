import assert from "node:assert/strict";
const base = new URL(process.argv[2] || "http://localhost:3000");
const get = async path => {
  const response = await fetch(new URL(path,base),{redirect:"manual",signal:AbortSignal.timeout(30000)});
  assert.equal(response.status,200,path);
  return response;
};
const sitemap = await (await get("/sitemap.xml")).text();
const paths = new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname));
paths.add("/"); paths.add("/sitemap"); paths.add("/search");
const html = new Map(), assets = new Set(), links = new Map();
const batch = async (items,fn)=>{for(let i=0;i<items.length;i+=6)await Promise.all(items.slice(i,i+6).map(fn));};
function collect(value,from,kind) {
  if(!value || value.startsWith("#") || /^(mailto:|tel:|data:|javascript:)/i.test(value))return;
  const u=new URL(value.replaceAll("&amp;","&"),new URL(from,base));
  if(u.origin!==base.origin)return;
  if(kind==="asset" || /\.(?:webp|png|jpg|jpeg|svg|avif|mp4|webm|pdf|woff2|css|js|ico)$/i.test(u.pathname))assets.add(u.pathname+u.search);
  else if(!u.pathname.startsWith("/api/")&&!u.pathname.startsWith("/_next/"))links.set(u.pathname+u.search,from);
}
async function page(path){
  const r=await get(path);const body=await r.text();html.set(path,body);
  assert.match(body,/<title>[^<]+<\/title>/,path);
  assert.match(body,/id="bf-explore"/,path);
  for(const match of body.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g))collect(match[1],path,"link");
  for(const match of body.matchAll(/<(?:img|video|source|script|link)\b[^>]*\b(?:src|poster|href)="([^"]*)"/g))if(!match[1].startsWith("data:")) {
    const value=match[1];
    if(value.startsWith("/_next/")||/\.(?:webp|png|jpg|jpeg|svg|avif|mp4|webm|pdf|woff2|css|js|ico)(?:\?|$)/i.test(value))collect(value,path,"asset");
  }
}
await batch([...paths],page);
for(let round=0;round<4;round++){
 const pending=[...links.keys()].filter(p=>!html.has(p));
 if(!pending.length)break;
 await batch(pending,page);
}
await batch([...assets],async asset=>{const r=await fetch(new URL(asset,base),{method:"GET",signal:AbortSignal.timeout(30000)});assert.equal(r.status,200,asset);await r.body?.cancel();});
const home=await get("/");
assert.equal(home.headers.get("x-content-type-options"),"nosniff");
assert.equal(home.headers.get("x-frame-options"),"DENY");
assert.match(home.headers.get("permissions-policy")||"",/camera=\(\)/);
assert.match(html.get("/"),/<meta name="robots" content="noindex, nofollow"/);
assert.match(await (await get("/robots.txt")).text(),/Disallow: \//);
assert.equal((await fetch(new URL("/route-not-found-release-check",base))).status,404);
const health=await (await get("/api/health")).json();assert.equal(health.status,"ok");
const contact=await fetch(new URL("/api/v1/contact",base),{method:"POST",headers:{"content-type":"application/json"},body:"{}"});
assert.equal(contact.status,503,"Run release smoke with CONTACT_INQUIRIES_ENABLED=false");
console.log(`${paths.size} sitemap/entry routes; ${html.size} unique HTTP pages; ${links.size} internal link destinations; ${assets.size} referenced static assets. Passed headers, staging indexing, 404, liveness and disabled contact checks.`);
