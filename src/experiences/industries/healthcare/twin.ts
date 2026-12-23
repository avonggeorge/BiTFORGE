export const samples = {
  steady: [41,43,45,46,48],
  variable: [52,46,57,49,54],
  incomplete: [41,43,null,46,48],
} as const;
export type Settings = {
  dataset: keyof typeof samples;
  consent: boolean;
  source: "matched" | "conflict";
  freshness: "fresh" | "stale";
};
export const defaults:Settings={dataset:"steady",consent:true,source:"matched",freshness:"fresh"};
export const presets:{label:string;settings:Settings}[]=[
  {label:"Complete observations",settings:defaults},
  {label:"Variable signal",settings:{...defaults,dataset:"variable"}},
  {label:"Missing observation",settings:{...defaults,dataset:"incomplete"}},
  {label:"Stale record",settings:{...defaults,freshness:"stale"}},
  {label:"Consent withdrawn",settings:{...defaults,consent:false}},
  {label:"Source mismatch",settings:{...defaults,source:"conflict"}},
];
export function evaluate(settings:Settings) {
  const points=Array.from(samples[settings.dataset],n=>n as number|null);
  if(!settings.consent) return {ready:false,reason:"Consent withdrawn",detail:"The teaching model suppresses the observations and cannot synchronize a twin.",points:[] as (number|null)[]};
  if(settings.source==="conflict") return {ready:false,reason:"Source mismatch",detail:"The two synthetic record identifiers do not match. Reconcile the source before synchronization.",points};
  if(settings.freshness==="stale") return {ready:false,reason:"Stale record",detail:"The observation sequence is no longer current in this scenario. A new validated record is required.",points};
  if(points.some(n=>n===null)) return {ready:false,reason:"Missing observation",detail:"The simple model requires five complete observations. It will not invent a missing value.",points};
  return {ready:true,reason:"Data checks passed",detail:"Consent, source match, freshness and completeness checks pass in the fictional dataset.",points};
}
export function snapshot(settings:Settings,stage:number) {
  const result=evaluate(settings);
  const synced=result.ready&&stage>=1;
  const simulated=synced&&stage>=2;
  const reviewed=simulated&&stage>=3;
  const latest=synced?result.points[4]:null;
  const projected=simulated?Math.max(0,Math.min(100,2*result.points[4]!-result.points[3]!)):null;
  return {...result,synced,simulated,reviewed,latest,projected,status:!result.ready?"Blocked":reviewed?"Reviewed":simulated?"Simulation ready":synced?"Twin synchronized":"Ready"};
}
