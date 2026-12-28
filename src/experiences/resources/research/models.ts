import {studies,type StudyId} from "./studies";
export type Metric={label:string;value:string;detail:string};
export type ChartRow={label:string;a:number;b:number};
export type ModelResult={metrics:Metric[];chart:{title:string;unit:string;aLabel:string;bLabel:string;rows:ChartRow[];max:number};headers:string[];rows:(string|number)[][];csvHeaders:string[];csvRows:(string|number)[][];finding:string};
const percent=(n:number,d:number)=>d===0?"Undefined":(100*n/d).toFixed(1)+"%";
const scorePositive=[22,31,40,46,49,51,55,58,60,62,64,67,70,72,75,77,81,85,90,96];
const scoreNegative=[5,10,14,19,23,27,29,31,35,38,41,43,47,49,53,57,61,65,70,82];
export const thresholds=[30,40,50,60,70,90] as const;
export function classifier(threshold:number,shift:number){
 const records=[...scorePositive.map((score,i)=>({id:"P"+(i+1),label:1,original:score,score})),...scoreNegative.map((score,i)=>({id:"N"+(i+1),label:0,original:score,score:Math.min(100,score+shift)}))].map(r=>({...r,predicted:r.score>=threshold?1:0}));
 const tp=records.filter(r=>r.label===1&&r.predicted===1).length,fp=records.filter(r=>r.label===0&&r.predicted===1).length,fn=20-tp,tn=20-fp;
 return {records,tp,fp,fn,tn};
}
const failures=[[],["A"],["B"],["C"],["D"],["A","B"],["C","D"]];
const balanced=["A","B","C","D","A","B","C","D"],concentrated=["A","A","A","A","B","B","C","D"];
export function dependencyModel(failure:number,distribution:number){
 const down=failures[failure],domains=distribution===0?balanced:concentrated;
 const up=(d:string)=>!down.includes(d);
 const baseIdentity=up("A"),basePolicy=up("B"),dualIdentity=up("A")||up("D"),dualPolicy=up("B")||up("C");
 const rows=domains.map((domain,i)=>({id:"W"+(i+1),domain,app:up(domain),baseIdentity,basePolicy,dualIdentity,dualPolicy,base:up(domain)&&baseIdentity&&basePolicy,dual:up(domain)&&dualIdentity&&dualPolicy}));
 return {down,rows,base:rows.filter(r=>r.base).length,dual:rows.filter(r=>r.dual).length};
}
const traces=[[18,22,20,24,19,21,22,23,20,24,22,19],[12,16,24,72,84,60,36,18,12,15,30,20]];
export function queueTrace(profile:number,workers:number){
 let backlog=0;
 const capacity=workers*24;
 return traces[profile].map((arrivals,i)=>{const before=backlog;const done=Math.min(before+arrivals,capacity);backlog=before+arrivals-done;return {interval:i+1,arrivals,capacity,before,done,backlog};});
}
const sum=(values:number[])=>values.reduce((a,b)=>a+b,0);
const yes=(v:boolean)=>v?"Available":"Unavailable";
export function runStudy(id:StudyId,x:number,y:number):ModelResult{
 const study=studies.find(s=>s.id===id);
 if(!study||!study.controls[0].values.some(v=>v===x)||!study.controls[1].values.some(v=>v===y))throw RangeError("Unknown experimental setting");
 if(id==="threshold"){
  const r=classifier(x,y),sweep=thresholds.map(t=>({t,...classifier(t,y)}));
  return {metrics:[{label:"Precision",value:percent(r.tp,r.tp+r.fp),detail:r.tp+" true positives / "+(r.tp+r.fp)+" predicted positives"},{label:"Recall",value:percent(r.tp,20),detail:r.tp+" / 20 actual positives"},{label:"False-positive rate",value:percent(r.fp,20),detail:r.fp+" / 20 actual negatives"},{label:"Predicted positives",value:String(r.tp+r.fp),detail:"Out of 40 synthetic records"}],
  chart:{title:"Threshold sensitivity",unit:"records",aLabel:"True positives",bLabel:"False positives",rows:sweep.map(s=>({label:String(s.t),a:s.tp,b:s.fp})),max:20},
  headers:["Threshold","True positive","False positive","True negative","False negative"],rows:sweep.map(s=>[s.t,s.tp,s.fp,s.tn,s.fn]),csvHeaders:["record","actual_label","original_score","adjusted_score","predicted_label","threshold","negative_shift"],csvRows:r.records.map(v=>[v.id,v.label,v.original,v.score,v.predicted,x,y]),
  finding:"At threshold "+x+", "+r.tp+" positives are correctly identified, "+r.fp+" negatives are flagged, and "+r.fn+" positives are missed. The sweep tests how this trade-off changes as the threshold moves."};
 }
 if(id==="trust"){
  const r=dependencyModel(x,y);
  return {metrics:[{label:"Baseline workloads",value:r.base+" / 8",detail:percent(r.base,8)+" with dependencies present"},{label:"Replicated workloads",value:r.dual+" / 8",detail:percent(r.dual,8)+" with dependencies present"},{label:"Difference",value:"+"+(r.dual-r.base),detail:"Additional available workloads"},{label:"Domains unavailable",value:String(r.down.length),detail:r.down.join(", ")||"All domains present"}],
  chart:{title:"Workloads available by domain",unit:"workloads",aLabel:"Baseline",bLabel:"Replicated",rows:["A","B","C","D"].map(d=>({label:"Domain "+d,a:r.rows.filter(v=>v.domain===d&&v.base).length,b:r.rows.filter(v=>v.domain===d&&v.dual).length})),max:Math.max(1,...["A","B","C","D"].map(d=>r.rows.filter(v=>v.domain===d).length))},
  headers:["Workload","App domain","Application","Baseline chain","Replicated chain"],rows:r.rows.map(v=>[v.id,v.domain,yes(v.app),yes(v.base),yes(v.dual)]),csvHeaders:["workload","domain","app_available","baseline_identity","baseline_policy","replicated_identity","replicated_policy","baseline_available","replicated_available","failed_domains","distribution"],csvRows:r.rows.map(v=>[v.id,v.domain,+v.app,+v.baseIdentity,+v.basePolicy,+v.dualIdentity,+v.dualPolicy,+v.base,+v.dual,r.down.join("+")||"none",y===0?"balanced":"concentrated"]),
  finding:"The baseline has "+r.base+" available workloads and the replicated design has "+r.dual+". Applications in unavailable domains remain unavailable even if the replicated control plane is present."};
 }
 const base=queueTrace(x,1),candidate=queueTrace(x,y),peakBase=Math.max(...base.map(v=>v.backlog)),peakCandidate=Math.max(...candidate.map(v=>v.backlog)),total=sum(base.map(v=>v.arrivals)),done=sum(candidate.map(v=>v.done));
 return {metrics:[{label:"Candidate completed",value:done+" / "+total,detail:"Jobs processed across 12 intervals"},{label:"Baseline peak queue",value:String(peakBase),detail:"Jobs pending at interval boundary"},{label:"Candidate peak queue",value:String(peakCandidate),detail:"Jobs pending at interval boundary"},{label:"Candidate final queue",value:String(candidate.at(-1)!.backlog),detail:"Unfinished work; not dropped jobs"}],
 chart:{title:"Backlog across the trace",unit:"jobs",aLabel:"One worker",bLabel:y+" candidate "+(y===1?"worker":"workers"),rows:candidate.map((v,i)=>({label:String(v.interval),a:base[i].backlog,b:v.backlog})),max:Math.max(1,peakBase,peakCandidate)},
 headers:["Interval","Arrivals","Baseline completed","Baseline pending","Candidate completed","Candidate pending"],rows:candidate.map((v,i)=>[v.interval,v.arrivals,base[i].done,base[i].backlog,v.done,v.backlog]),csvHeaders:["interval","arrivals","baseline_capacity","baseline_completed","baseline_pending","candidate_workers","candidate_capacity","candidate_completed","candidate_pending","trace"],csvRows:candidate.map((v,i)=>[v.interval,v.arrivals,base[i].capacity,base[i].done,base[i].backlog,y,v.capacity,v.done,v.backlog,x===0?"steady":"bursty"]),
 finding:"Across "+total+" synthetic arrivals, the candidate completes "+done+" jobs. The peak pending queue changes from "+peakBase+" to "+peakCandidate+" jobs. The trace and worker assumptions determine the result."};
}
export function toCsv(result:ModelResult){return [result.csvHeaders,...result.csvRows].map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(",")).join("\r\n")+"\r\n";}
