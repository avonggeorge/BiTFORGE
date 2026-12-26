export const locations = [
 {id:"store",name:"City showroom",detail:"Local pickup / dispatch",days:1},
 {id:"hub",name:"Micro-fulfilment hub",detail:"Urban automated inventory",days:2},
 {id:"regional",name:"Regional distribution",detail:"Consolidated transport",days:4},
] as const;
export type Policy="fastest"|"consolidated";
export const cases=[
 {id:"normal",label:"Normal demand",note:"Stock is available across all locations.",stock:[5,10,12],capacity:[5,8,12],verified:[true,true,true]},
 {id:"sold-out",label:"Showroom sold out",note:"The showroom has no stock. Other locations may fulfil the request.",stock:[0,10,12],capacity:[5,8,12],verified:[true,true,true]},
 {id:"surge",label:"Demand surge",note:"Dispatch capacity at the hub is reduced.",stock:[5,10,12],capacity:[5,2,12],verified:[true,true,true]},
 {id:"hold",label:"Provenance hold",note:"The hub batch lacks verified provenance and cannot be allocated.",stock:[5,10,12],capacity:[5,8,12],verified:[true,false,true]},
 {id:"disruption",label:"Regional disruption",note:"Regional transport is unavailable and local stock is limited.",stock:[2,4,12],capacity:[2,3,0],verified:[true,true,true]},
 {id:"unverified",label:"All batches unverified",note:"No batch meets the verification requirement. Dispatch is blocked.",stock:[5,10,12],capacity:[5,8,12],verified:[false,false,false]},
] as const;
export type CaseId=typeof cases[number]["id"];
export const initialQuantity=8;
export function allocate(id:CaseId, quantity:number, policy:Policy, permitPartial:boolean){
 const scenario=cases.find(s=>s.id===id)!;
 const eligible=locations.map((_,i)=>scenario.verified[i]?Math.min(scenario.stock[i],scenario.capacity[i]):0);
 const requested=Math.max(1,Math.min(12,Math.trunc(quantity)));
 const target=Math.min(requested,eligible.reduce((a,b)=>a+b,0));
 const fulfilled=permitPartial||target===requested?target:0;
 let winner=[0,0,0], score=[Infinity,Infinity,Infinity];
 for(let a=0;a<=Math.min(fulfilled,eligible[0]);a++)for(let b=0;b<=Math.min(fulfilled-a,eligible[1]);b++){
   const c=fulfilled-a-b;if(c<0||c>eligible[2])continue;
   const amounts=[a,b,c];
   const shipments=amounts.filter(n=>n>0).length;
   const latest=Math.max(0,...amounts.map((n,i)=>n?locations[i].days:0));
   const weighted=amounts.reduce((sum,n,i)=>sum+n*locations[i].days,0);
   const rank=policy==="fastest"?[latest,weighted,shipments]:[shipments,latest,weighted];
   if(rank.some((v,i)=>v<score[i]&&rank.slice(0,i).every((x,j)=>x===score[j]))){winner=amounts;score=rank;}
 }
 const nodes=locations.map((p,i)=>({...p,stock:scenario.stock[i],capacity:scenario.capacity[i],verified:scenario.verified[i],eligible:eligible[i],reserved:winner[i]}));
 return {nodes,requested,fulfilled,unfilled:requested-fulfilled,shipments:winner.filter(n=>n>0).length,latest:Math.max(0,...nodes.map(p=>p.reserved?p.days:0)),status:fulfilled===requested?"Complete plan":fulfilled>0?"Partial plan":"On hold"};
}
