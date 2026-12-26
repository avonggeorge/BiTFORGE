export const batteryCapacity=200;
export const batteryPower=60;
export const efficiency=.9;
export const criticalLoad=40;
export const scenarios=[
 {id:"sunny",label:"High renewable output",description:"Strong daytime generation and normal grid support.",renewable:[150,180,130,80],grid:[80,80,80,80]},
 {id:"cloud",label:"Cloud cover",description:"Intermittent generation reduces available renewable power.",renewable:[65,25,45,20],grid:[80,80,80,80]},
 {id:"evening",label:"Evening peak",description:"Renewable output falls while demand remains steady.",renewable:[55,25,10,0],grid:[60,60,60,60]},
 {id:"island",label:"Islanded microgrid",description:"Grid supply is unavailable, leaving renewables and storage.",renewable:[85,40,15,0],grid:[0,0,0,0]},
 {id:"limited",label:"Grid constraint",description:"External supply headroom is limited.",renewable:[40,20,50,20],grid:[20,20,20,20]},
 {id:"recovery",label:"Grid restoration",description:"Grid supply becomes available during the final two hours.",renewable:[20,25,45,80],grid:[0,0,80,80]},
] as const;
export type Scenario=typeof scenarios[number]["id"];
export type Policy="battery"|"grid";
export function dispatch(id:Scenario,load:number,initialPercent:number,reservePercent:number,policy:Policy){
 const scenario=scenarios.find(s=>s.id===id)!;
 let stored=batteryCapacity*initialPercent/100;
 const reserve=batteryCapacity*reservePercent/100;
 const hours=scenario.renewable.map((renewable,i)=>{
  const opening=stored;
  const gridLimit=scenario.grid[i];
  let remaining=Math.max(0,load-renewable),grid=0,discharge=0,charge=0;
  const drawBattery=()=>{discharge=Math.min(remaining,batteryPower,Math.max(0,(stored-reserve)*efficiency));remaining-=discharge;stored-=discharge/efficiency;};
  const drawGrid=()=>{grid=Math.min(remaining,gridLimit);remaining-=grid;};
  if(policy==="battery"){drawBattery();drawGrid();}else{drawGrid();drawBattery();}
  const surplus=Math.max(0,renewable-load);
  charge=Math.min(surplus,batteryPower,Math.max(0,(batteryCapacity-stored)/efficiency));
  stored+=charge*efficiency;
  const served=load-remaining;
  return {hour:i+1,renewable,gridLimit,opening,stored,grid,discharge,charge,curtailed:surplus-charge,served,unserved:remaining,criticalServed:Math.min(criticalLoad,served),criticalUnserved:Math.max(0,criticalLoad-served)};
 });
 const total=hours.reduce((t,h)=>({served:t.served+h.served,unserved:t.unserved+h.unserved,criticalUnserved:t.criticalUnserved+h.criticalUnserved,grid:t.grid+h.grid,curtailed:t.curtailed+h.curtailed}),{served:0,unserved:0,criticalUnserved:0,grid:0,curtailed:0});
 return {hours,total,ending:stored,reserve};
}
