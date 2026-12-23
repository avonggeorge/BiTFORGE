// Local fixtures. An action describes an outcome without contacting an external service.
export const triggers = [
  {
    name: "Latency reading", field: "Response time", unit: "ms", value: 145, threshold: 100, rule: 0,
    actions: [
      ["Create a ticket", "Open a support ticket for the network operations team."],
      ["Notify the engineer", "Send the latest reading to the on-call engineer."],
      ["Log the reading", "Add the reading to the service performance report."],
    ],
  },
  {
    name: "Purchase request", field: "Request amount", unit: "₦", value: 185000, threshold: 150000, rule: 0,
    actions: [
      ["Request approval", "Route the purchase to a manager for review."],
      ["Notify finance", "Send the request amount to the finance team."],
      ["Log the request", "Add the request to the procurement register."],
    ],
  },
  {
    name: "Stock update", field: "Units remaining", unit: "units", value: 8, threshold: 10, rule: 1,
    actions: [
      ["Draft a reorder", "Prepare a draft order for the purchasing team to review."],
      ["Notify the storekeeper", "Send a stock alert to the storekeeper."],
      ["Schedule a count", "Add an inventory check to the warehouse task list."],
    ],
  },
] as const;

export const rules = [
  { name: "At least", symbol: "≥", matches: (a:number, b:number) => a >= b },
  { name: "At most", symbol: "≤", matches: (a:number, b:number) => a <= b },
  { name: "Equal to", symbol: "=", matches: (a:number, b:number) => a === b },
] as const;

export type Settings = {
  trigger: number;
  rule: number;
  action: number;
  value: string;
  threshold: string;
};

export function preset(trigger: number): Settings {
  const { value, threshold, rule } = triggers[trigger];
  return { trigger, rule, action: 0, value: String(value), threshold: String(threshold) };
}

export const maximum = 99999999;
export function validNumber(raw: string) {
  return /^\d+$/.test(raw) && Number(raw) <= maximum;
}

function format(n: number, unit: string) {
  const amount = n.toLocaleString("en-US");
  if (unit === "₦") return unit + amount;
  return amount + " " + (n === 1 && unit === "units" ? "unit" : unit);
}

export function evaluate(settings: Settings) {
  const { trigger, rule, action, value, threshold } = settings;
  if (!validNumber(value) || !validNumber(threshold)) return null;
  const event = triggers[trigger];
  const test = rules[rule];
  const a = Number(value);
  const b = Number(threshold);
  const passed = test.matches(a,b);
  const input = format(a,event.unit);
  const limit = format(b,event.unit);
  const operator = a === b ? "equal to" : a > b ? "above" : "below";
  return {
    passed, trigger: event.name, action: event.actions[action][0],
    comparison: `${input} ${test.symbol} ${limit}`,
    reason: `${input} is ${operator} ${limit}.`,
  };
}

export type Result = NonNullable<ReturnType<typeof evaluate>>;
