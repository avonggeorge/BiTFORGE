import { cases } from "../bitvault/records";
import { branches, checks, earliest, midnight, money, schedule } from "../bitcloud/usage";

type FollowUp = { status:string; team:string; next:string };
const followUps: Record<string,FollowUp[]> = {
  "NET-042": [
    {status:"Offline", team:"Network lead", next:"Test the backup LTE route and review the proposed switch."},
    {status:"Approved", team:"Network engineer", next:"Move Abuja order traffic to the approved LTE route."},
    {status:"Testing", team:"Abuja branch", next:"Submit a test order and confirm that the system saves it once."},
    {status:"On backup", team:"Network operations", next:cases[0].next},
  ],
  "QA-016": [
    {status:"Cost increase", team:"QA lead", next:"Confirm the testing window and review the proposed 16:00 shutdown."},
    {status:"Approved", team:"Platform engineer", next:"Restore the weekday stop job for the three QA servers."},
    {status:"Scheduled", team:"Cloud analyst", next:"Check all three server states after 16:00 WAT."},
    {status:"Stopped", team:"Finance", next:cases[1].next},
  ],
};

// Each fixed-width clock time belongs to the same fictional workday in WAT.
export const timeline = cases.flatMap(c=>c.entries.map(entry=>({
  id:c.id, name:c.name, time:entry.time, title:entry.title, owner:entry.owner,
}))).sort((a,b)=>a.time.localeCompare(b.time));
export const initial = timeline.findIndex(event=>event.id==="QA-016");
const billed = schedule(midnight);
const baseline = schedule(earliest);

export function snapshot(index:number) {
  if (!Number.isInteger(index) || index<0 || index>=timeline.length) throw new RangeError("Invalid event index");
  const event = timeline[index];
  const tickets = cases.flatMap(c=>{
    const entries = c.entries.filter(item=>item.time<=event.time);
    if (!entries.length) return [];
    const stage = entries.length-1;
    return [{id:c.id, name:c.name, entries, stage, verified:stage===c.entries.length-1, ...followUps[c.id][stage]}];
  });
  const route = tickets[0].stage;
  const sites = branches.map((name,i)=>{
    if (i!==0) return {name, state:"Online", reading:checks[0].readings[i], ok:true};
    if (route<2) return {name,state:"Offline",reading:"Timeout",ok:false};
    if (route===2) return {name,state:"Testing",reading:"LTE",ok:false};
    return {name,state:"On backup",reading:"LTE",ok:true};
  });
  const cloud = tickets.find(t=>t.id==="QA-016");
  const costs = cloud ? {billed,baseline,forecast:cloud.verified ? schedule(earliest) : null} : null;
  const verified = tickets.filter(t=>t.verified).length;
  return {event,tickets,sites,online:sites.filter(s=>s.ok).length,costs,verified,open:tickets.length-verified};
}

export function handover(view:ReturnType<typeof snapshot>) {
  const {event,sites,costs,tickets,open,verified} = view;
  const lines = [
    "BiTFORGE · Enterprise Dashboard · FICTIONAL SAMPLE",
    "Shift handover · "+event.time+" WAT",
    "",
    "ORDER SERVICE",
    ...sites.map(s=>s.name+" · "+s.state+" · "+s.reading),
    "",
    "QA COMPUTE",
  ];
  if (costs) {
    lines.push("Reported week · "+money(costs.billed.cost)+" for "+costs.billed.hours+" server hours",
      "Previous week · "+money(costs.baseline.cost)+" for "+costs.baseline.hours+" server hours");
    if (costs.forecast) lines.push("Next week forecast · "+money(costs.forecast.cost)+" for "+costs.forecast.hours+" server hours. Actual bill pending.");
    lines.push("Illustrative compute charges only. Storage, transfers and taxes excluded.");
  } else lines.push("No usage report yet.");
  lines.push("", "HANDOVER · "+open+" in progress · "+verified+" verified with follow-up");
  for (const t of tickets) {
    const latest=t.entries[t.entries.length-1];
    lines.push("", t.id+" · "+t.name+" · "+t.status,latest.time+" · "+latest.owner+" · "+latest.body,
      "Next · "+t.team+" · "+t.next);
  }
  return lines.join("\n")+"\n";
}
