// From the project root, pass --simulation or the URL of a running site.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const source = readFileSync("src/experiences/services/enterprise/orders.ts","utf8");
const {outputText} = ts.transpileModule(source, {
  compilerOptions: {target:ts.ScriptTarget.ES2020, module:ts.ModuleKind.ESNext},
});
const {initial, transition, summary, money, limit, initialStock, unitPrice} =
  await import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));

assert.equal(money(180000),"₦180,000");
assert.equal(summary(initial).total,180000);
assert.equal(transition({...initial,quantity:1},"decrease").quantity,1);
assert.equal(transition({...initial,quantity:limit},"increase").quantity,limit);
let cases=0;
for (let start=0;start<=initialStock;start++) {
  for (let quantity=1;quantity<=limit;quantity++) {
    const draft={...initial,onHand:start,quantity};
    const amount=quantity*unitPrice;
    const supply=Math.max(start,quantity);
    const left=supply-quantity;
    assert.equal(summary(draft).shortage,Math.max(0,quantity-start));
    if (start<quantity) assert.deepEqual(transition(draft,"reserve"),draft);
    const stocked=transition(draft,"restock");
    assert.equal(stocked.onHand,supply);
    assert.deepEqual(transition(stocked,"restock"),stocked);
    const held=transition(stocked,"reserve");
    assert.deepEqual(summary(held),{available:left,reserved:quantity,total:amount,shortage:0,due:0,received:0});
    assert.equal(held.onHand,supply);
    assert.deepEqual(transition(held,"release"),stocked);
    const shipped=transition(held,"dispatch");
    assert.deepEqual(summary(shipped),{available:left,reserved:0,total:amount,shortage:0,due:amount,received:0});
    assert.equal(shipped.onHand,left);
    const paid=transition(shipped,"pay");
    assert.deepEqual(summary(paid),{available:left,reserved:0,total:amount,shortage:0,due:0,received:amount});
    assert.equal(paid.payments,amount);
    assert.deepEqual(paid.recent,[{id:draft.id,quantity,amount}]);
    for(const state of [draft,held,shipped,paid]) {
      assert.deepEqual(transition(state,"reset"),initial);
      if(state!==draft) for(const cmd of ["increase","decrease","reserve","restock"])
        assert.deepEqual(transition(state,cmd),state);
      if(state!==held) for(const cmd of ["dispatch","release"]) assert.deepEqual(transition(state,cmd),state);
      if(state!==shipped) assert.deepEqual(transition(state,"pay"),state);
      if(state!==paid) assert.deepEqual(transition(state,"next"),state);
    }
    const next=transition(paid,"next");
    assert.equal(next.id,draft.id+1);
    assert.equal(next.onHand,left);
    assert.equal(next.payments,amount);
    assert.equal(summary(next).received,0);
    cases++;
  }
}
let order=initial;
for(let n=0;n<10;n++) {
  for(const command of ["restock","reserve","dispatch","pay","next"]) order=transition(order,command);
}
assert.equal(order.payments,13*unitPrice);
assert.equal(order.onHand,0);
assert.deepEqual(order.recent.map(row=>row.id),[1010,1009,1008]);
assert.deepEqual(transition(order,"reset"),initial);
console.log(cases,"stock and quantity combinations plus ten consecutive orders passed.");
if (process.argv[2] === "--simulation") process.exit(0);
const base = new URL(process.argv[2] || "http://localhost:3000");
const route = "/services/enterprise-systems";
async function get(path) {
  const response=await fetch(new URL(path,base), {redirect:"manual"});
  assert.equal(response.status,200,path);
  return response;
}
const html=await (await get(route)).text();
for (const token of [
  "Enterprise Systems | BiTFORGE", 'href="#orders"', 'id="orders"', "From order to payment",
  "Sales", "Inventory", "Finance", "Reserve stock", "Reset demo", "What we connect",
  'href="#project"', 'id="project"', 'name="message"', "/services/enterprise.webp",
]) assert(html.includes(token), "Missing " + token);
for (const path of ["/services","/sitemap","/sitemap.xml","/search?q=enterprise%20systems"])
  assert((await (await get(path)).text()).includes(route), path + " missing service link");
const art=await get("/services/enterprise.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),readFileSync("public/services/enterprise.webp"));
console.log("Enterprise Systems page, image, order desk, enquiry and navigation checks passed.");
