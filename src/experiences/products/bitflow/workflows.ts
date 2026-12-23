// Fixed fictional workflows. No action calls an external system.
export const stages = ["Request", "Approval", "Change", "Check"] as const;
export const scenarios = {
  outage: {
    id: "NET-042", name: "Abuja outage", source: "Trace the outage in BitCore", href: "/products/bitcore",
    owners: ["Service desk", "Network lead", "Network engineer", "Abuja branch"],
    initial: "Twelve reports from Abuja. The primary fibre link is down.",
    request: "Move order traffic to LTE?",
    reason: "Abuja can’t submit orders. Kano and Lagos can. Ask the network lead to approve a temporary switch for Abuja orders only.",
    sent: "Requested a temporary switch to LTE.",
    review: "Review the backup route",
    evidence: "The order system responded in 68 ms over LTE during an isolated check. You can approve the switch or ask for a plan to return to fibre.",
    question: "Who will switch back to fibre?",
    missing: "The network lead wants a named owner and a test plan before approving the temporary route.",
    returned: "Requested a plan for returning to fibre.",
    supplement: "The network team will confirm the carrier repair and test the fibre link before moving traffic back.",
    revised: "Added the fibre recovery plan.",
    change: "Switch Abuja orders to LTE",
    scope: "The network lead approved the temporary route. Leave Kano, Lagos and other Abuja traffic unchanged. Keep the carrier ticket open.",
    apply: "Switch to LTE", changed: "Moved Abuja order traffic to LTE.",
    check: "Can staff save an order?",
    test: "The application responds over LTE. Submit test order BF-1042 and check that the system saves it exactly once.",
    verify: "Run test order",
    issue: "Order confirmation timed out",
    failed: "The branch received no confirmation for BF-1042.",
    recovery: "Check the order history before retrying. A second submission could create a duplicate.",
    resolve: "Look up BF-1042", resolved: "Found one saved order in the order history.",
    retry: "Confirm the saved order",
    retryBody: "The order exists. Ask branch staff to match the saved order ID with the original request without resubmitting it.",
    retest: "Confirm order ID",
    outcome: "Abuja can take orders again",
    result: "The system saved BF-1042 exactly once. LTE remains active. The network team still needs to verify the fibre repair.",
    final: "Confirmed one copy of BF-1042 over LTE.",
  },
  cloud: {
    id: "QA-016", name: "Cloud costs", source: "Model the bill in BitCloud", href: "/products/bitcloud",
    owners: ["Cloud analyst", "QA lead", "Platform engineer", "Cloud analyst"],
    initial: "Three QA servers ran for 240 hours combined, up from 120.",
    request: "Restore the 16:00 shutdown?",
    reason: "The last deployment removed the stop job. The servers now run until midnight. Ask the QA lead to confirm the weekday test window.",
    sent: "Requested a 16:00 WAT weekday stop.",
    review: "Confirm the testing window",
    evidence: "QA runs from 08:00 to 16:00 WAT on weekdays. You can approve the schedule or request the list of affected servers.",
    question: "Which servers will stop?",
    missing: "The QA lead wants to check that the job excludes production. Attach the test inventory for review.",
    returned: "Requested the list of test servers.",
    supplement: "The inventory lists QA-01, QA-02 and QA-03. The job excludes all production servers.",
    revised: "Attached the three QA server names.",
    change: "Restore the weekday stop job",
    scope: "The QA lead approved a 16:00 WAT stop for QA-01, QA-02 and QA-03. Production stays online.",
    apply: "Restore schedule", changed: "Restored the 16:00 WAT weekday job.",
    check: "Did all three servers stop?",
    test: "It’s 16:05 WAT. Compare the running servers with the approved list and confirm production stayed online.",
    verify: "Check server states",
    issue: "QA-03 is still running",
    failed: "The job stopped only two of the three servers.",
    recovery: "The job skipped QA-03 because its test label was missing. Confirm its identity against the approved list, correct the label and retry that server only.",
    resolve: "Retry QA-03 only", resolved: "Matched QA-03 to the list, fixed its label and retried.",
    retry: "Recheck the server list",
    retryBody: "Check the three QA servers again and confirm that production is still running.",
    retest: "Recheck servers",
    outcome: "All three QA servers stopped",
    result: "Production stayed online. Five eight-hour days would total 120 server hours next week. Compare that forecast with the next bill.",
    final: "Verified all three stops and confirmed production stayed online.",
  },
} as const;
export type Scenario = keyof typeof scenarios;
export type Phase = "request" | "review" | "revise" | "recheck" | "change" | "check" | "issue" | "retry" | "done";
type Choice = { label: string; event: string; to: Phase };
type Step = { stage: number; title: string; copy: string; actions: Choice[] };

export function steps(key: Scenario): Record<Phase, Step> {
  const c = scenarios[key];
  const approve: Choice = { label:"Approve change", event:"Approved the proposed change.", to:"change" };
  const pass: Choice = { label:c.verify, event:c.final, to:"done" };
  return {
    request: {stage:0, title:c.request, copy:c.reason, actions:[{label:"Request approval", event:c.sent, to:"review"}]},
    review: {stage:1, title:c.review, copy:c.evidence, actions:[approve, {label:"Ask for details", event:c.returned, to:"revise"}]},
    revise: {stage:0, title:c.question, copy:c.missing, actions:[{label:"Attach details", event:c.revised, to:"recheck"}]},
    recheck: {stage:1, title:"Review the added details", copy:c.supplement, actions:[approve]},
    change: {stage:2, title:c.change, copy:c.scope, actions:[{label:c.apply, event:c.changed, to:"check"}]},
    check: {stage:3, title:c.check, copy:c.test, actions:[pass, {label:"Simulate a failed check", event:c.failed, to:"issue"}]},
    issue: {stage:3, title:c.issue, copy:c.recovery, actions:[{label:c.resolve, event:c.resolved, to:"retry"}]},
    retry: {stage:3, title:c.retry, copy:c.retryBody, actions:[{...pass, label:c.retest}]},
    done: {stage:4, title:c.outcome, copy:c.result, actions:[]},
  };
}

export type Run = { key: Scenario; phase: Phase; log: { owner: string; message: string }[] };
export function start(key: Scenario): Run {
  return {key, phase:"request", log:[{ owner:scenarios[key].owners[0], message:scenarios[key].initial }]};
}

export function owner(run: Run) {
  if (run.phase === "done") return "Verified";
  const stage = run.phase === "issue" ? 2 : steps(run.key)[run.phase].stage;
  return scenarios[run.key].owners[stage];
}

export function advance(run: Run, to: Phase): Run {
  const choice = steps(run.key)[run.phase].actions.find(action=>action.to===to);
  if (!choice) return run;
  const entry = { owner:owner(run), message:choice.event };
  return { ...run, phase:choice.to, log:[entry, ...run.log] };
}
