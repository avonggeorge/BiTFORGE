export const paths = [
  { id:"fiber", name:"Optical backbone", detail:"Terrestrial fiber", latency:8, capacity:240 },
  { id:"edge", name:"Regional edge mesh", detail:"Terrestrial radio + edge", latency:18, capacity:120 },
  { id:"orbit", name:"Orbital relay", detail:"Non-terrestrial satellite", latency:42, capacity:90 },
] as const;
export type PathId = typeof paths[number]["id"];
export const scenarios = [
  { id:"normal", label:"Normal operation", capacities:[240,120,90], detail:"All three paths are available." },
  { id:"fiber-cut", label:"Fiber outage", capacities:[0,120,90], detail:"The optical backbone is unavailable." },
  { id:"edge-congestion", label:"Edge congestion", capacities:[240,40,90], detail:"The edge mesh has reduced headroom." },
  { id:"orbital-loss", label:"Satellite unavailable", capacities:[240,120,0], detail:"The non-terrestrial path is unavailable." },
  { id:"isolated", label:"Orbital only", capacities:[0,0,90], detail:"Both low-latency terrestrial paths are unavailable." },
  { id:"offline", label:"Total outage", capacities:[0,0,0], detail:"No viable transport remains." },
] as const;
export type Scenario = typeof scenarios[number]["id"];
export type Policy = "latency"|"headroom";
export const criticalDemand = 40;
export const latencyLimit = 25;
export const initialDemand = 180;
export function plan(id:Scenario, demand:number, policy:Policy, mode:"existing"|"recovery" = "recovery") {
 const scenario = scenarios.find(s=>s.id===id)!;
 const lanes = paths.map((p,i)=>({...p,available:scenario.capacities[i],critical:0,bestEffort:0}));
 const candidates = mode==="existing"?lanes.slice(0,1):lanes;
 let criticalLeft=criticalDemand, bestLeft=demand-criticalDemand;
 const criticalOrder=[...candidates].sort((a,b)=>a.latency-b.latency);
 for(const p of criticalOrder){
  if(p.latency>latencyLimit)continue;
  p.critical=Math.min(criticalLeft,p.available);
  criticalLeft-=p.critical;
 }
 const bestOrder=[...candidates].sort((a,b)=>policy==="headroom"&&mode==="recovery"?(b.available-b.critical)-(a.available-a.critical)||a.latency-b.latency:a.latency-b.latency);
 for(const p of bestOrder){
  p.bestEffort=Math.min(bestLeft,p.available-p.critical);
  bestLeft-=p.bestEffort;
 }
 const served=demand-criticalLeft-bestLeft;
 return {lanes,served,unserved:demand-served,criticalServed:criticalDemand-criticalLeft,criticalLeft,bestLeft,status:served===demand?"Fully served":served===0?"Unavailable":"Degraded"};
}
