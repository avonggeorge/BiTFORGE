// A local exercise. The fibre repair and all link readings are simulated.
export type Scenario = "available" | "congested";
export type Stage = 0 | 1 | 2 | 3;
export type Desk = { scenario: Scenario; stage: Stage };
export type Command = Scenario | "advance" | "reset";
export const initial: Desk = { scenario: "available", stage: 0 };

export function transition(state: Desk, command: Command): Desk {
  if (command === "reset") return initial;
  if (command !== "advance") {
    return command === state.scenario ? state : { scenario: command, stage: 0 };
  }
  const next = [1, 2, 3, 0] as const;
  return { ...state, stage: next[state.stage] };
}

const first = {
  title: "Branch offline",
  detail: "The Abuja office has lost its fibre connection. Check the backup radio link before moving staff traffic.",
  action: "Test backup link",
  event: "Fibre signal lost",
};
const paths = {
  available: [
    first,
    {
      title: "Backup ready",
      detail: "All 20 test packets arrived over radio. The link has enough spare capacity to carry the office traffic.",
      action: "Switch to radio",
      event: "Radio test passed",
    },
    {
      title: "Radio connected",
      detail: "Traffic now uses the backup link. Check that a staff member can sign in and open a shared file.",
      action: "Verify access",
      event: "Traffic switched to radio",
    },
    {
      title: "Access restored",
      detail: "Sign-in and file access both passed over radio. The fibre repair ticket stays open until the primary link is stable.",
      action: "Replay incident",
      event: "App access verified",
    },
  ],
  congested: [
    first,
    {
      title: "Backup congested",
      detail: "Only 14 of 20 test packets arrived. The radio link is at capacity. Keep staff traffic off it and request urgent fibre repair.",
      action: "Escalate to provider",
      event: "Radio test failed",
    },
    {
      title: "Repair reported",
      detail: "The provider reports that fibre service is back. Test sign-in and file access from the office before closing the ticket.",
      action: "Verify access",
      event: "Provider reports repair",
    },
    {
      title: "Access restored",
      detail: "Sign-in and file access both passed over fibre. The team has logged a separate capacity review for the backup link.",
      action: "Replay incident",
      event: "App access verified",
    },
  ],
} as const;

export function snapshot({ scenario, stage }: Desk) {
  const radio = scenario === "available";
  const active = stage >= 2 ? radio ? "radio" : "fibre" : "none";
  const path = paths[scenario];
  return {
    ...path[stage],
    active,
    fibre: active === "fibre" ? "Connected" : "Offline",
    backup: stage === 0 ? "Standby" : !radio ? "Congested" : stage === 1 ? "Ready" : "Connected",
    apps: stage === 3 ? "Verified" : stage === 2 ? "Test needed" : "Unreachable",
    history: path.slice(0, stage + 1).map(item => item.event),
  };
}
