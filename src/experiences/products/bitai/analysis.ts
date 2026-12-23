// All observations are fictional. Each suggestion can only use the selected sources.
export const teams = ["Network operations","Application support","Cloud operations","Service desk"] as const;
type Team = typeof teams[number];
type Sample = {
  name:string;
  report:string;
  sources:[string,string][];
  team:Team;
  hypothesis:string;
  reasoning:string;
  followUp:string;
};

const orders = "Twelve staff in Abuja report that the order system won’t open.";
export const samples:Sample[] = [
  {
    name:"Incident A", report:orders, team:"Network operations",
    sources:[
      ["Branch checks","Abuja is offline. Kano and Lagos can open orders."],
      ["Gateway log","The Abuja router responds locally. Its fibre interface is down."],
      ["Backup test","An isolated LTE check reaches the order system in 68 ms."],
    ],
    hypothesis:"Likely fibre link failure",
    reasoning:"Only Abuja is affected and its gateway reports a failed link. The fault could be local equipment or the carrier circuit.",
    followUp:"Check the optical terminal and confirm circuit status with the carrier before requesting a switch to LTE.",
  },
  {
    name:"Incident B", report:orders, team:"Application support",
    sources:[
      ["Branch checks","Abuja, Kano and Lagos all receive HTTP 503."],
      ["Gateway log","Abuja’s fibre link is up. The carrier gateway responds in 12 ms."],
      ["Release history","The order service was updated four minutes before the first report."],
    ],
    hypothesis:"Likely shared service failure",
    reasoning:"All three sites reach the service but receive errors. A fault on Abuja’s fibre alone cannot explain that pattern.",
    followUp:"Check service and dependency logs for the first 503 response before recommending a rollback.",
  },
  {
    name:"Cloud costs",report:"The QA team’s weekly cloud bill doubled after a deployment.",team:"Cloud operations",
    sources:[
      ["Usage report","Test servers ran for 240 hours this week, up from 120."],
      ["Schedule history","The deployment removed the nightly shutdown rule."],
      ["Billing detail","The hourly rate stayed the same. The extra 120 hours were outside working hours."],
    ],
    hypothesis:"Likely missed shutdowns",
    reasoning:"The missing timer could explain why server hours doubled. Verify whether the QA team needed the extra runtime.",
    followUp:"Confirm the testing window with the QA lead before restoring the shutdown schedule.",
  },
];

const partial = [
  [
    "Other sites can still open orders. Check the local gateway to narrow the fault to a link or device.",
    "The router reports a failed link. Compare branches to check whether the application also has a wider problem.",
    "LTE reaches the application. Compare the primary path and other branches before blaming the carrier.",
  ],
  [
    "The same error across three branches contradicts a fault confined to Abuja. Check the branch gateway too.",
    "The carrier gateway responds. A working first hop alone cannot rule out a fault further along the path.",
    "The timing makes the release worth checking. Compare sites and inspect connectivity before attributing the failure to the update.",
  ],
  [
    "The extra server hours could explain the bill. Check whether the shutdown schedule changed.",
    "The shutdown rule is missing. Check the usage report to see whether the servers ran longer.",
    "The additional runtime occurred after hours. Compare the usage totals and shutdown schedule to explain why.",
  ],
];

const corroboration = [
  "The successful LTE test also points to a problem on the primary path.",
  "The recent release is a lead. Timing alone cannot establish the cause.",
  "The unchanged rate and after-hours usage support that explanation.",
];

export function assess(index:number,selected:number[]) {
  const sample=samples[index];
  const has=(i:number)=>selected.includes(i);
  const ready=has(0) && has(1);
  const missing=sample.sources.slice(0,2).filter((_,i)=>!has(i)).map(([name])=>name);
  const evidence=sample.sources.filter((_,i)=>has(i));
  const heading=ready ? sample.hypothesis : !evidence.length ?
    (index===2?"Did the deployment raise costs?":"Could the carrier be down?") :
    (index===1 && has(0)?"A branch fault is unlikely":"More evidence needed");
  const explanation=ready ? sample.reasoning+(has(2)?" "+corroboration[index]:"") :
    !evidence.length ? (index===2?"The bill rose after a deployment. Check what changed and how long the servers ran.":
    "All reports came from Abuja. That tells us who called, but other branches could be affected too.") :
    partial[index][has(0)?0:has(1)?1:2]+(has(2)&&(has(0)||has(1))?" "+sample.sources[2][1]:"");
  return {ready,heading,explanation,missing,evidence};
}

export function brief(index:number,selected:number[],team:Team) {
  const report=assess(index,selected);
  if(!report.ready) return "";
  const sample=samples[index];
  return [
    "BitAI · Fictional incident for review",
    "For "+team, sample.report, "",
    ...report.evidence.map(([source,text])=>source+" — "+text),
    "",report.heading,report.explanation,"", "Next check",sample.followUp,
  ].join("\n");
}
