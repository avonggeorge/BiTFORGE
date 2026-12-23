// Editable examples, not measurements of client projects.
export const examples = [
  {
    name: "Student admissions", volume: "120", current: "15", target: "5",
    pilot: "Try an online form with one department. Check each application against its supporting documents.",
    expand: "Connect the form to the student register. Check for duplicate records before adding another department.",
    review: "Reconcile the register with accepted applications. Keep an assisted option for applicants who need help.",
  },
  {
    name: "Purchase requests", volume: "80", current: "18", target: "9",
    pilot: "Route one department’s requests through a shared approval queue. Test a request that needs two signatures.",
    expand: "Connect approved requests to finance. Check spending limits and exceptions with each new department.",
    review: "Match orders to approvals and audit the exception log before retiring the spreadsheet.",
  },
  {
    name: "IT support", volume: "200", current: "9", target: "3",
    pilot: "Move one team’s email requests into a ticket queue. Check that urgent issues reach the right engineer.",
    expand: "Add more teams to the queue. Review duplicate tickets and the time to first response.",
    review: "Compare reopened tickets and resolution times. Keep a separate way to report a portal outage.",
  },
] as const;

export const fields = [
  {key:"volume", label:"Cases per week", max:100000},
  {key:"current", label:"Current minutes per case", max:1440},
  {key:"target", label:"Digital minutes per case", max:1440},
] as const;

export type Inputs = Record<typeof fields[number]["key"], string> & { share:number };

export function preset(index: number): Inputs {
  const { volume, current, target } = examples[index];
  return { volume, current, target, share:50 };
}

export function valid(raw: string, max: number) {
  return /^\d+$/.test(raw) && Number(raw) >= 1 && Number(raw) <= max;
}

export function estimate(inputs: Inputs) {
  const { share } = inputs;
  if (!Number.isInteger(share) || share < 0 || share > 100 ||
      fields.some(({key,max}) => !valid(inputs[key], max))) return null;
  const count = Number(inputs.volume);
  // Keep all arithmetic in hundredths of a minute to avoid rounding intermediate results.
  const before = count * Number(inputs.current) * 100;
  const remaining = count * Number(inputs.current) * (100 - share);
  const digital = count * Number(inputs.target) * share;
  const after = remaining + digital;
  const delta = before - after;
  const scale = Math.max(before,after);
  return {
    before, remaining, digital, after, delta,
    widths: [before, remaining, digital].map(n => n * 100 / scale),
    outcome: delta > 0 ? "saved" : delta < 0 ? "added" : "unchanged",
  } as const;
}

const number = new Intl.NumberFormat("en-US", {maximumFractionDigits:2});
export function duration(amount: number) {
  const time = Math.abs(amount);
  if (time < 6000) return number.format(time / 100) + " min";
  return number.format(time / 6000) + " h";
}

export function advice(index:number, share:number, delta:number) {
  const example = examples[index];
  if (!share) return ["Baseline", "Time a sample of cases from start to finish. Record staff effort separately from time spent waiting."];
  if (delta <= 0) return ["Review the pilot", "The new process takes as much time or more. Check for duplicate steps and compare error rates before expanding."];
  if (share <= 25) return ["Pilot", example.pilot];
  if (share < 100) return ["Expansion", example.expand];
  return ["Full rollout", example.review];
}
