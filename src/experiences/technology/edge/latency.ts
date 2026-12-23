// A deliberately simplified one-second window of fictional campus sensor events.
export const links = [
  {id:"healthy",name:"Healthy WAN",rtt:35},
  {id:"slow",name:"Congested WAN",rtt:180},
  {id:"offline",name:"WAN offline",rtt:null}
] as const;
export const architectures = [
  {id:"cloud",name:"Cloud only",description:"Send every event to a central processor."},
  {id:"edge",name:"Edge only",description:"Process events on the campus gateway."},
  {id:"hybrid",name:"Hybrid",description:"Use local capacity first, then send overflow to the cloud."}
] as const;
export const loads=[20,60,120] as const;
export type LinkState=typeof links[number]["id"];
export type Architecture=typeof architectures[number]["id"];
export type Load=typeof loads[number];
export const limits={edge:80,cloud:200,edgeLatency:20,cloudProcessing:30,deadline:100} as const;
export const defaults={link:"slow" as LinkState,load:120 as Load,architecture:"hybrid" as Architecture};
export function simulate(architecture:Architecture,link:LinkState,load:Load){
  const wan=links.find(l=>l.id===link)!;
  const local=architecture==="cloud"?0:Math.min(load,limits.edge);
  const remote=architecture==="edge"||wan.rtt===null?0:Math.min(load-local,limits.cloud);
  const cloudLatency=wan.rtt===null?null:wan.rtt+limits.cloudProcessing;
  const served=local+remote;
  const onTime=local+(cloudLatency!==null&&cloudLatency<=limits.deadline?remote:0);
  const late=served-onTime;
  const unserved=load-served;
  const mean=served?Math.round((local*limits.edgeLatency+remote*(cloudLatency??0))/served):null;
  return {local,remote,served,onTime,late,unserved,mean,cloudLatency};
}
export function compare(link:LinkState,load:Load){
  return architectures.map(a=>({...a,...simulate(a.id,link,load)}));
}
