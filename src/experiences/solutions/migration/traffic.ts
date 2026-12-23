// Each snapshot represents a separate batch of 1,000 read-only catalogue requests.
export const batch = 1000;
export const limits = { p95: 300, errors: 5 };
export const readings = {
  baseline: { share: 0, p95: 186, errors: 2, label: "Original route" },
  pilot:    { share: 10, p95: 181, errors: 2, label: "Pilot" },
  half:     { share: 50, p95: 163, errors: 1, label: "Half traffic" },
  slow:     { share: 50, p95: 684, errors: 18, label: "Database slowdown" },
  restored: { share: 0, p95: 191, errors: 2, label: "Slow route isolated" },
  rollback: { share: 0, p95: 188, errors: 2, label: "Traffic restored" },
  full:     { share: 100, p95: 147, errors: 1, label: "Full traffic" },
  done:     { share: 100, p95: 145, errors: 1, label: "Final check" },
} as const;

export type Phase = keyof typeof readings;
export type Action = "pilot" | "expand" | "fault" | "rollback" | "move" | "verify" | "repair" | "reset";
export function healthy({ p95, errors }: { p95: number; errors: number }) {
  return p95 <= limits.p95 && errors <= limits.errors;
}

const moves: Record<Phase, Partial<Record<Action, Phase>>> = {
  baseline: { pilot: "pilot" },
  pilot: { expand: "half", fault: "slow", rollback: "rollback" },
  half: { move: "full", rollback: "rollback" },
  slow: { rollback: "restored" },
  restored: { repair: "pilot" },
  rollback: { pilot: "pilot" },
  full: { verify: "done", rollback: "rollback" },
  done: {},
};

export function choices(phase: Phase) {
  return (Object.keys(moves[phase]) as Action[]).filter(action =>
    action === "rollback" || healthy(readings[phase])
  );
}

export function transition(history: Phase[], action: Action): Phase[] {
  if (action === "reset") return ["baseline"];
  const phase = history[history.length - 1];
  const next = moves[phase][action];
  if (!next || !choices(phase).includes(action)) return history;
  return [...history.slice(-5), next];
}
