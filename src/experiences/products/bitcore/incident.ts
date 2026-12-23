// The cases use fixed, fictional observations. No network requests are made.
export const cases = ["Incident A", "Incident B"] as const;
export type Case = typeof cases[number];
export const nodes = ["gateway","primary","backup","app"] as const;
export type NodeId = typeof nodes[number];
export const nodeNames = {gateway:"Abuja gateway",primary:"Primary fibre",backup:"Backup LTE",app:"Order system"};

export const labels = {
  trace:"Trace the fault", backup:"Test backup link", escalate:"Escalate to app team",
  approve:"Request approval", switch:"Switch to LTE", repair:"Restore the app",
  verify:"Run a test order", compare:"Try other incident",
};
export type Action = keyof typeof labels;
export type Phase = "report" | "link" | "app" | "tested" | "approved" | "switched" | "assigned" | "repaired" | "recovered" | "resolved";
type Stage = {title:string; copy:string; actions:Action[]};
export const stages:Record<Phase,Stage> = {
  report: {
    title:"Orders won’t open",
    copy:"Twelve people in Abuja have reported the same problem. Check the gateway and compare the order system from three branches.",
    actions:["trace"],
  },
  link: {
    title:"Only Abuja is offline",
    copy:"The gateway responds, but its fibre link is down. Kano and Lagos can still reach the order system. What would you check next?",
    actions:["backup","escalate"],
  },
  app: {
    title:"All three branches are affected",
    copy:"The gateway and primary link respond. The order system returns a service error in Abuja, Kano and Lagos. Who should investigate?",
    actions:["backup","escalate"],
  },
  tested: {
    title:"The backup test passed",
    copy:"An isolated check reached the order system over LTE in 68 ms. Staff still use the failed fibre route. Ask the network lead to approve a temporary switch.",
    actions:["approve"],
  },
  approved: {
    title:"Network lead approved",
    copy:"The team can now move order traffic to LTE. Fibre remains down and the carrier repair is still open.",
    actions:["switch"],
  },
  switched: {
    title:"Traffic is on LTE",
    copy:"The application responds over the backup link. Submit a sample order to check that staff can complete the whole task.",
    actions:["verify"],
  },
  assigned: {
    title:"The app team found a failed release",
    copy:"The errors began after an application update. The service owner has approved restoring the previous version. Keep branch routing unchanged.",
    actions:["repair"],
  },
  repaired: {
    title:"The application responds again",
    copy:"The previous version is running. All three branches can reach it over their original links. Check that a new order is saved correctly.",
    actions:["verify"],
  },
  recovered: {
    title:"Orders restored over LTE",
    copy:"Test order BF-1042 was saved once. Abuja can take orders again. Keep the carrier ticket open until the fibre link is repaired and tested.",
    actions:["compare"],
  },
  resolved: {
    title:"Orders restored on fibre",
    copy:"Test order BF-1042 was saved once. All three sites passed their checks. The primary route stayed in use throughout the incident.",
    actions:["compare"],
  },
};

export type State = { scenario:Case; phase:Phase; hint:string };
export function start(scenario:Case):State {
  return {scenario,phase:"report",hint:""};
}
const next:Partial<Record<Phase, Partial<Record<Action,Phase>>>> = {
  link:{backup:"tested"}, tested:{approve:"approved"}, approved:{switch:"switched"},
  switched:{verify:"recovered"}, app:{escalate:"assigned"}, assigned:{repair:"repaired"},
  repaired:{verify:"resolved"},
};

export function transition(state:State, action:Action | Case | "reset"):State {
  if (action==="reset") return start(state.scenario);
  if (action==="Incident A" || action==="Incident B") return start(action);
  const {scenario,phase}=state;
  if (!stages[phase].actions.includes(action)) return state;
  if (action==="compare") return start(scenario==="Incident A"?"Incident B":"Incident A");
  if (action==="trace") return {scenario,phase:scenario==="Incident A"?"link":"app",hint:""};
  const target=next[phase]?.[action];
  if (target) return {scenario,phase:target,hint:""};
  if (phase==="link" && action==="escalate")
    return {...state,hint:"The app team confirms the service is healthy elsewhere. Test the unused route out of Abuja."};
  if (phase==="app" && action==="backup")
    return {...state,hint:"LTE reaches the same service error. Changing carriers won’t fix it. Pass the three branch results to the app team."};
  return state;
}

export function snapshot(phase:Phase) {
  const known = phase!=="report";
  const fibreDown = ["link","tested","approved","switched","recovered"].includes(phase);
  const onBackup = phase==="switched" || phase==="recovered";
  const outage = phase==="app" || phase==="assigned";
  const verified = phase==="recovered" || phase==="resolved";
  const tested = phase==="tested" || phase==="approved";
  const reachable = known && !outage && (!fibreDown || onBackup);
  const service = !known ? "Unknown" : outage ? "Error 503" : "Online";
  return {
    verified, reachable,
    primary: !known?"unknown":fibreDown?"failed":"active",
    backup: onBackup?"active":tested?"ready":"standby",
    sites: [!known?"Reported":outage?"Error 503":reachable?"Online":"Offline",service,service],
    states: {
      gateway:known?"Online":"Unchecked",
      primary:!known?"Unchecked":fibreDown?"Down":"Active",
      backup:onBackup?"Active":tested?"Test passed":"Standby",
      app:service,
    },
    details: {
      gateway:known?"The local gateway responds in 2 ms. Staff devices can reach it.":"The Abuja office shares this gateway. Run the trace to check it.",
      primary:!known?"Fibre is the usual route to the order system.":fibreDown?"The carrier link is down. The network team is tracking the repair.":"The carrier gateway responds in 12 ms over fibre.",
      backup:onBackup?"Order traffic now uses LTE. The service responds in 68 ms.":tested?"The isolated LTE check passed in 68 ms. No staff traffic has moved.":"LTE is the alternate path. It carries no staff traffic.",
      app:!known?"The order system serves Abuja, Kano and Lagos.":outage?"All three sites receive HTTP 503 from the order service.":verified?"The system saved test order BF-1042 exactly once.":reachable?"All three sites can reach the service. An order still needs to be verified.":"The service is available from Kano and Lagos. Abuja has no working route in use.",
    },
  } as const;
}
