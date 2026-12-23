// Fixed samples for a fictional QA environment, in West Africa Time.
export const start = 8;
export const earliest = 16;
export const midnight = 24;
export const servers = 3;
export const weekdays = 5;
export const hourlyRate = 200;
export const readings = {
  CPU:    [32,58,74,63,46,77,84,52,9,6,4,5,3,5,4,3],
  Memory: [46,55,68,74,62,80,78,66,31,29,26,25,26,24,23,22],
};

export type Metric = keyof typeof readings;

export function money(amount:number) {
  return "₦"+amount.toLocaleString("en-US");
}

export function clock(hour:number) {
  return hour===midnight ? "Midnight" : String(hour).padStart(2,"0")+":00";
}

export function schedule(stop:number) {
  if (!Number.isInteger(stop) || stop<earliest || stop>midnight) throw new RangeError("Invalid stop hour");
  const hours=(stop-start)*servers*weekdays;
  const removed=(midnight-stop)*servers*weekdays;
  return {hours,removed,cost:hours*hourlyRate,saving:removed*hourlyRate};
}

export const branches = ["Abuja","Kano","Lagos"];
// Each string is the result of a single synthetic check.
export const checks = [
  {
    label:"Abuja outage",
    readings:["Timeout","48 ms","36 ms"],
    title:"Only Abuja times out",
    message:"Kano and Lagos can reach the order system. Check the Abuja gateway and carrier link before restarting the application.",
    link:"/products/bitcore", action:"Trace the route in BitCore",
  },
  {
    label:"Service error",
    readings:["HTTP 503","HTTP 503","HTTP 503"],
    title:"All three sites receive an error",
    message:"The service responds but cannot process requests. Compare the first errors with recent deployments and check shared dependencies.",
    link:"/products/bitai", action:"Review the evidence in BitAI",
  },
  {
    label:"Healthy",
    readings:["42 ms","48 ms","36 ms"],
    title:"All three checks passed",
    message:"Each branch reached the order system. Ask staff to place a test order to verify the full workflow before closing the incident.",
    link:"/services/cloud-infrastructure", action:"Explore cloud infrastructure",
  },
];

export function probe(value:string) {
  return value==="Timeout" ? "Offline" : value==="HTTP 503" ? "Error" : "Online";
}
