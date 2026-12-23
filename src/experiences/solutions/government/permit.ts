// Local demonstration only. These sample choices do not describe a real permit policy.
export const events = ["Community workshop", "Book fair", "Art exhibition"] as const;
export const roles = ["Applicant", "Reviewer"] as const;
export type Role = typeof roles[number];
type Stage = "draft" | "submitted" | "returned" | "resubmitted" | "approved";
export type Permit = {
  role: Role;
  event: typeof events[number];
  stage: Stage;
  marked: boolean;
  offline: boolean;
  wasReturned: boolean;
};

export type Action =
  | { type: "view"; role: Role }
  | { type: "event"; event: Permit["event"] }
  | { type: "plan"; marked: boolean }
  | { type: "submit" | "return" | "approve" | "connection" | "reset" };

export function initialPermit(): Permit {
  return { role:"Applicant", event:events[0], stage:"draft", marked:false, offline:false, wasReturned:false };
}

export function permissions(p: Permit) {
  const applicant = p.role === "Applicant";
  const edit = applicant && (p.stage === "draft" || p.stage === "returned");
  const review = !applicant && (p.stage === "submitted" || p.stage === "resubmitted");
  return {
    edit, review,
    submit: edit && !p.offline && (p.stage === "draft" || p.marked),
    approve: review && p.marked && !p.offline,
    returnPlan: review && !p.marked && !p.offline,
  };
}

export function transition(p: Permit, action: Action): Permit {
  const can = permissions(p);
  switch(action.type) {
    case "reset": return initialPermit();
    case "connection": return {...p, offline: !p.offline};
    case "view": return {...p, role:action.role};
    case "event": return can.edit && p.stage === "draft" && events.includes(action.event)
      ? {...p, event:action.event} : p;
    case "plan": return can.edit ? {...p, marked:action.marked} : p;
    case "submit": return can.submit
      ? {...p, stage:p.stage === "draft" ? "submitted" : "resubmitted"} : p;
    case "return": return can.returnPlan ? {...p, stage:"returned", wasReturned:true} : p;
    case "approve": return can.approve ? {...p, stage:"approved"} : p;
  }
}

export const labels = {
  draft:"Draft", submitted:"Awaiting review", returned:"Correction requested",
  resubmitted:"Awaiting review", approved:"Approved",
};

export function history(p: Permit) {
  const steps = ["Draft created"];
  if (p.stage !== "draft") steps.push("Application submitted");
  if (p.wasReturned) {
    steps.push("Reviewer requested marked exits");
    if (p.stage !== "returned") steps.push("Revised plan submitted");
  }
  if (p.stage === "approved") steps.push("Reviewer approved the request");
  return steps;
}
