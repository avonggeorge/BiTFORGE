// All observations and hypotheses are synthetic. Counts mean monitored reachability, not power status.
export type Telemetry={gateway:boolean;internet:boolean;apA:number;apB:number};
const healthy:Telemetry={gateway:true,internet:true,apA:5,apB:5};
export const observations=[
 {id:"normal",name:"Normal operation",time:"09:00",values:{gateway:true,internet:true,apA:5,apB:5}},
 {id:"building-b",name:"Building B silent",time:"09:05",values:{gateway:true,internet:true,apA:5,apB:0}},
 {id:"single-ap",name:"One AP unreachable",time:"09:10",values:{gateway:true,internet:true,apA:5,apB:4}},
 {id:"wan",name:"Internet probe fails",time:"09:15",values:{gateway:true,internet:false,apA:5,apB:5}},
 {id:"gateway",name:"Gateway unreachable",time:"09:20",values:{gateway:false,internet:false,apA:0,apB:0}},
 {id:"mixed",name:"Mixed reachability",time:"09:25",values:{gateway:true,internet:true,apA:4,apB:3}}
] as const;
export const hypotheses=[
 {id:"healthy",name:"No fault",note:"All paths are available."},
 {id:"b-power",name:"Switch B power loss",note:"A powered-off switch would make all five downstream access points unreachable."},
 {id:"b-uplink",name:"Switch B uplink loss",note:"A broken uplink would also make all five downstream access points unreachable from the monitor."},
 {id:"b-ap",name:"One AP B offline",note:"Four access points remain reachable in building B."},
 {id:"wan",name:"WAN path loss",note:"Local access points remain reachable while the internet probe fails."},
 {id:"gateway",name:"Gateway path loss",note:"The configured monitor cannot reach the gateway or devices behind it."}
] as const;
export type Observation=typeof observations[number]["id"];
export type Hypothesis=typeof hypotheses[number]["id"];
export const metrics=[
 {id:"gateway",label:"Gateway probe"},
 {id:"internet",label:"Internet probe"},
 {id:"apA",label:"Building A APs"},
 {id:"apB",label:"Building B APs"}
] as const;
export const defaults={observation:"building-b" as Observation,hypothesis:"b-power" as Hypothesis};
export function predict(hypothesis:Hypothesis):Telemetry{
 switch(hypothesis){
  case "healthy":return {...healthy};
  case "b-power":case "b-uplink":return {...healthy,apB:0};
  case "b-ap":return {...healthy,apB:4};
  case "wan":return {...healthy,internet:false};
  case "gateway":return {gateway:false,internet:false,apA:0,apB:0};
 }
}
export function compare(observation:Observation,hypothesis:Hypothesis){
 const selected=observations.find(o=>o.id===observation)!;
 const predicted=predict(hypothesis);
 const rows=metrics.map(m=>({...m,observed:selected.values[m.id],predicted:predicted[m.id],match:selected.values[m.id]===predicted[m.id]}));
 const exact=hypotheses.filter(h=>metrics.every(m=>predict(h.id)[m.id]===selected.values[m.id]));
 return {selected,predicted,rows,matched:rows.filter(r=>r.match).length,exact};
}
export function formatValue(value:boolean|number){return typeof value==="boolean"?value?"Reachable":"No response":value+" / 5";}
