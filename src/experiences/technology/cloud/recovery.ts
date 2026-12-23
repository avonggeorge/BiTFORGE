export const designs = [
  { id:"backup", name:"Backup & restore", detail:"Two primary servers · hourly off-site snapshot", primary:2, reserve:0, restored:2, recovery:30, lag:17, method:"Restore the 12:00 snapshot and start two replacement servers." },
  { id:"warm", name:"Warm standby", detail:"Two primary servers · one running standby", primary:2, reserve:1, restored:1, recovery:8, lag:2, method:"Promote the asynchronous replica and route requests to the standby." },
  { id:"sync", name:"Synchronous standby", detail:"Two primary servers · two ready standbys", primary:2, reserve:2, restored:2, recovery:2, lag:0, method:"Fence the primary, promote the synchronously replicated database and redirect requests." }
] as const;
export type Design = typeof designs[number]["id"];
export const demands = [80,160,240] as const;
export type Demand = typeof demands[number];
export const times = [-1,0,2,5,8,15,30] as const;
export type Time = typeof times[number];
export const defaults = {design:"warm" as Design,demand:160 as Demand,time:0 as Time};
export function simulate(design:Design,demand:Demand,time:Time) {
  const plan=designs.find(p=>p.id===design)!;
  const failed=time>=0;
  const recovered=failed&&time>=plan.recovery;
  const capacity=(!failed?plan.primary:recovered?plan.restored:0)*100;
  const served=Math.min(capacity,demand);
  const lost=failed?plan.lag*4:0;
  const savedMinute=17-plan.lag;
  return {plan,failed,recovered,capacity,served,unserved:demand-served,lost,
    running:!failed?plan.primary+plan.reserve:recovered?plan.restored:plan.reserve,
    status:!failed?"Primary online":recovered?"Recovery site online":"Service interrupted",
    copyTime:"12:"+String(savedMinute).padStart(2,"0")};
}
