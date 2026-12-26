export const scenarios=[
 {id:"normal",label:"Normal production",note:"All stations are available with normal modeled quality.",fabrication:[24,24,24,24,24,24],assembly:[20,20,20,20,20,20],inspection:[18,18,18,18,18,18],rejectEvery:20,stock:120},
 {id:"fabrication",label:"Fabrication downtime",note:"The fabrication cell is unavailable in hours 2 and 3.",fabrication:[24,0,0,24,24,24],assembly:[20,20,20,20,20,20],inspection:[18,18,18,18,18,18],rejectEvery:20,stock:120},
 {id:"assembly",label:"Assembly bottleneck",note:"Assembly capacity is reduced; upstream buffers may fill.",fabrication:[24,24,24,24,24,24],assembly:[8,8,8,8,8,8],inspection:[18,18,18,18,18,18],rejectEvery:20,stock:120},
 {id:"inspection",label:"Quality gate hold",note:"Inspection is unavailable in hours 3 and 4. No product bypasses it.",fabrication:[24,24,24,24,24,24],assembly:[20,20,20,20,20,20],inspection:[18,18,0,0,18,18],rejectEvery:20,stock:120},
 {id:"drift",label:"Quality drift",note:"The fictional reject frequency increases to one in five inspected units.",fabrication:[24,24,24,24,24,24],assembly:[20,20,20,20,20,20],inspection:[18,18,18,18,18,18],rejectEvery:5,stock:120},
 {id:"material",label:"Material shortage",note:"Only 36 verified material kits are available for the work order.",fabrication:[24,24,24,24,24,24],assembly:[20,20,20,20,20,20],inspection:[18,18,18,18,18,18],rejectEvery:20,stock:36},
] as const;
export type Scenario=typeof scenarios[number]["id"];
export type Policy="throughput"|"lean";
export function simulate(id:Scenario,target:number,policy:Policy){
 const s=scenarios.find(s=>s.id===id)!;
 const bufferLimit=policy==="throughput"?60:12;
 const initialStock=Math.min(target,s.stock);
 let raw=initialStock, fabricated=0,assembled=0,passed=0,rejected=0,inspected=0;
 const hours=Array.from({length:6},(_,i)=>{
  // Downstream consumes opening inventory; every unit takes at least one interval per stage.
  const checked=Math.min(assembled,s.inspection[i]);
  const failed=Math.floor((inspected+checked)/s.rejectEvery)-Math.floor(inspected/s.rejectEvery);
  inspected+=checked;assembled-=checked;passed+=checked-failed;rejected+=failed;
  const built=Math.min(fabricated,s.assembly[i],bufferLimit-assembled);
  fabricated-=built;assembled+=built;
  const made=Math.min(raw,s.fabrication[i],bufferLimit-fabricated);
  raw-=made;fabricated+=made;
  return {hour:i+1,raw,fabricated,assembled,passed,rejected,inspected,made,built,checked,failed,fabCapacity:s.fabrication[i],assemblyCapacity:s.assembly[i],inspectionCapacity:s.inspection[i]};
 });
 const end=hours[hours.length-1];
 return {hours,end,initialStock,bufferLimit,unavailable:target-initialStock,unfinished:target-end.passed,yield:inspected?passed/inspected*100:0};
}
