// Both customers start with the same draft. Only confirmed bookings occupy a time.
export const times = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"] as const;
export const customers = ["Ada", "Timi"] as const;
type Time = typeof times[number];
type Customer = typeof customers[number];
type Slot = { draft: Time; confirmed: Time | null };
export type Schedule = {
  active: Customer;
  slots: Record<Customer, Slot>;
  cancelled: boolean;
};

type Action =
  | { type: "switch"; customer: Customer }
  | { type: "choose"; time: Time }
  | { type: "confirm" | "cancel" | "reset" };

export function initialSchedule(): Schedule {
  return {
    active: "Ada",
    slots: { Ada: {draft: "10:00", confirmed: null}, Timi: {draft: "10:00", confirmed: null} },
    cancelled: false,
  };
}

export function review({active, slots}: Schedule) {
  const other: Customer = active === "Ada" ? "Timi" : "Ada";
  const {draft, confirmed} = slots[active];
  const taken = slots[other].confirmed;
  const conflict = taken === draft;
  const alternative = times.find(t => t > draft && t !== confirmed && t !== taken)
    ?? times.find(t => t !== confirmed && t !== taken);
  return {other, draft, confirmed, taken, conflict, alternative};
}

export function schedule(state: Schedule, action: Action): Schedule {
  const {active, slots} = state;
  const {draft, confirmed, conflict} = review(state);
  function update(slot: Slot, cancelled = false): Schedule {
    return { active, slots: {...slots, [active]: slot}, cancelled };
  }
  switch (action.type) {
    case "reset": return initialSchedule();
    case "switch": return {...state, active: action.customer, cancelled: false};
    case "choose": return times.includes(action.time) ? update({draft:action.time, confirmed}) : state;
    case "cancel": return confirmed ? update({draft:confirmed, confirmed:null}, true) : state;
    case "confirm":
      // Recheck at commit, even if the control was rendered before a competing selection.
      if (conflict || draft === confirmed) return state;
      return update({draft, confirmed:draft});
  }
}
