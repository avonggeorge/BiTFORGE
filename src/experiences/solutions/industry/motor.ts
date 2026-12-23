// Synthetic samples in °C and mm/s. Readings are indexed by sample, not elapsed time.
export type Sample = readonly [temperature:number, vibration:number];
const baseline: Sample[] = [[48,1.4],[49,1.5],[48,1.4],[51,1.6],[50,1.5],[52,1.6]];
const wear: Sample[] = [...baseline,[56,2.2],[63,3.1],[71,4.2],[79,5.5]];
const spike: Sample[] = [...baseline,[53,1.7],[55,1.8],[64,1.9],[79,1.8]];
const failure: Sample[] = [...wear,[85,6.5],[92,7.6],[98,8.4]];
const restart: Sample[] = [[47,1.3],[49,1.5],[50,1.5]];
export const prior: Sample[] = [
  [47,1.3],[50,1.7],[49,1.6],[50,1.5],[52,1.7],[54,1.9],
  [59,2.6],[64,3.3],[73,4.5],[78,5.3],[86,6.8],[91,7.3],[96,8.3],
];
export const minutes = {planned:20, breakdown:95};
export const status = {
  running:"Running", warning:"Wear warning", transient:"Load spike", clear:"Load normal",
  planned:"Planned stop", breakdown:"Breakdown", serviced:"Service complete", repaired:"Repair complete",
};
export type Phase = keyof typeof status;
export const samples: Record<Phase, Sample[]> = {
  running:baseline, warning:wear, transient:spike, clear:[...spike,[65,1.7],[55,1.6],[51,1.5]],
  planned:wear, breakdown:failure, serviced:[...wear,...restart], repaired:[...failure,...restart],
};

// This illustrative rule uses two consecutive rises in each signal. It is not a machine limit.
export function wearPattern(trace: Sample[]) {
  if (trace.length < 3) return false;
  const [a,b,c] = trace.slice(-3);
  return c[0] >= 75 && c[1] >= 4 && a[0]<b[0] && b[0]<c[0] && a[1]<b[1] && b[1]<c[1];
}

export const paths = {
  running:{wear:"warning",spike:"transient"},
  warning:{service:"planned",failure:"breakdown"},
  transient:{sample:"clear"}, clear:{},
  planned:{finish:"serviced"},breakdown:{finish:"repaired"},
  serviced:{compare:"breakdown"},repaired:{compare:"planned"},
} as const;
export type Action = "wear" | "spike" | "service" | "failure" | "sample" | "finish" | "compare" | "reset";
export function transition(phase:Phase, action:Action): Phase {
  if(action === "reset") return "running";
  const next: Partial<Record<Action,Phase>> = paths[phase];
  return next[action] ?? phase;
}
