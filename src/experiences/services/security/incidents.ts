// Synthetic fixtures for the local exercise. Each reading covers one minute.
export const incidents = [
  {
    id: "identity", title: "Unrecognised sign-in", area: "Identity", priority: "High",
    metric: "Requests from this session", start: 14 * 60 + 5,
    readings: [0,0,0,0,0,0,0,0,0,1,4,3,7,14,10,18],
    summary: "A staff member confirms that a new sign-in was not theirs. The session is still active in the staff portal.",
    action: "Revoke session",
    contained: "The portal has revoked the session. Check whether it can still reach staff records.",
    check: "Check session",
    verified: "The portal rejected the old session. The identity team can now review earlier activity with the account owner.",
  },
  {
    id: "sharing", title: "Public folder link", area: "Data", priority: "High",
    metric: "Public views of this folder", start: 14 * 60,
    readings: [0,0,0,1,0,2,0,1,1,4,3,6,10,7,12,16],
    summary: "A project folder is open to anyone with the link. Its owner confirms that only the project team should have access.",
    action: "Restrict sharing",
    contained: "The public link is disabled. Check that visitors are denied access and project members can still open the folder.",
    check: "Check permissions",
    verified: "The guest check failed as expected and a project member could open the folder. Earlier public views still need review.",
  },
  {
    id: "network", title: "Guest network access", area: "Network", priority: "Medium",
    metric: "Guest connections to staff printers", start: 13 * 60 + 50,
    readings: [0,1,0,1,1,0,3,2,4,1,0,6,11,8,9,12],
    summary: "Guest devices can reach staff printers. The office policy allows guests to use the internet only.",
    action: "Isolate guest traffic",
    contained: "The guest network now has a separate access policy. Verify that guests can browse the web without reaching staff printers.",
    check: "Check isolation",
    verified: "The guest device reached the internet but could not reach a staff printer. Staff printing still works.",
  },
] as const;

export type Stage = 0 | 1 | 2;
export const labels = ["Open", "Contained", "Verified"] as const;

export function advance(stages: readonly Stage[], index: number): Stage[] {
  return stages.map((stage, i) => i !== index ? stage : stage === 0 ? 1 : 2);
}

export function nextPending(stages: readonly Stage[], selected: number) {
  for (let offset = 1; offset <= stages.length; offset++) {
    const index = (selected + offset) % stages.length;
    if (stages[index] !== 2) return index;
  }
  return -1;
}

export function activity(index: number, stage: Stage) {
  const { readings, start } = incidents[index];
  // Keep the event history visible when appending the post-action readings.
  return [...readings, ...Array<number>(stage).fill(0)].map((value, i) => {
    const minute = start + i;
    const time = [Math.floor(minute / 60), minute % 60].map(n => String(n).padStart(2, "0")).join(":");
    return { value, time };
  });
}
