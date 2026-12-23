export type Settings = {
  credential: "valid" | "revoked";
  beneficiary: "known" | "new";
  review: "pending" | "approved" | "rejected";
  rail: "available" | "unavailable";
  amount: 2400 | 12000;
};
export const opening = {sender:10000, receiver:1500};
export const defaults:Settings = {credential:"valid",beneficiary:"known",review:"pending",rail:"available",amount:2400};
export const presets: {label:string; settings:Settings}[] = [
  {label:"Routine payment",settings:defaults},
  {label:"New beneficiary",settings:{...defaults,beneficiary:"new"}},
  {label:"Rail interruption",settings:{...defaults,rail:"unavailable"}},
  {label:"Revoked credential",settings:{...defaults,credential:"revoked"}},
  {label:"Insufficient funds",settings:{...defaults,amount:12000}},
];
export type Status = "Passed" | "Review required" | "Blocked" | "Queued" | "Settled" | "Not run";
type Stage = {name:string; status:Status; detail:string};
const stageNames = ["Identity & authority","Policy & review","Funds validation","Settlement"] as const;
export function evaluate(settings:Settings) {
  const stages:Stage[] = [];
  const add=(name:string,status:Status,detail:string)=>stages.push({name,status,detail});
  if(settings.credential==="revoked") add(stageNames[0],"Blocked","The presented credential has been revoked. No transfer is permitted.");
  else {
    add(stageNames[0],"Passed","The simulated credential is valid and authorized for this payment.");
    if(settings.review==="rejected") add(stageNames[1],"Blocked","An independent reviewer rejected this payment.");
    else if(settings.beneficiary==="new" && settings.review!=="approved") add(stageNames[1],"Review required","A new beneficiary requires an independent approval before processing.");
    else {
      add(stageNames[1],"Passed",settings.beneficiary==="new"?"Independent approval recorded for the new beneficiary.":"Known beneficiary; the simulated policy permits processing.");
      if(settings.amount>opening.sender) add(stageNames[2],"Blocked","The available balance is lower than the requested amount.");
      else {
        add(stageNames[2],"Passed","Sufficient simulated funds exist. No balance has changed yet.");
        if(settings.rail==="unavailable") add(stageNames[3],"Queued","Settlement is unavailable. The intent is queued without moving demo funds.");
        else add(stageNames[3],"Settled","A matching debit and credit were posted together to the simulated ledger.");
      }
    }
  }
  return stages;
}
export function snapshot(settings:Settings,progress:number) {
  const executed=evaluate(settings);
  const visible=executed.slice(0,Math.max(0,Math.min(progress,executed.length)));
  const last=visible.at(-1);
  const complete=visible.length===executed.length;
  const settled=complete && last?.status==="Settled";
  const balances={sender:opening.sender-(settled?settings.amount:0),receiver:opening.receiver+(settled?settings.amount:0)};
  const stages:Stage[]=stageNames.map((name,i)=>visible[i]??{name,status:"Not run",detail:complete?"Not reached because an earlier check stopped the transfer.":"Awaiting execution."});
  return {stages, complete, settled, balances, outcome:complete?last!.status:visible.length?"In progress":"Ready",total:executed.length,visible:visible.length};
}
