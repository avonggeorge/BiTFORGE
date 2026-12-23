export const poles = ["01", "02", "03", "04", "05"] as const;
export type Pole = typeof poles[number];
type Fault = "lamp" | "signal";
type Light =
  | { stage: "normal" }
  | { stage: "alert" | "assigned" | "testing" | "retry" | "restored"; fault: Fault };

type Road = {selected: Pole; lights: Record<Pole, Light>};
export type Action =
  | {type:"select"; pole:Pole}
  | {type:"reset"}
  | {type:Fault | "dispatch" | "repair" | "verify" | "fail"};

export function initialRoad(): Road {
  return {selected:"03", lights:{
    "01":{stage:"normal"}, "02":{stage:"normal"}, "03":{stage:"normal"},
    "04":{stage:"normal"}, "05":{stage:"normal"},
  }};
}

export function update(road:Road, action:Action): Road {
  const {selected, lights} = road;
  const current = lights[selected];
  const change = (next:Light): Road => ({selected, lights:{...lights, [selected]:next}});
  switch (action.type) {
    case "reset": return initialRoad();
    case "select": return poles.includes(action.pole) ? {...road, selected:action.pole} : road;
    case "lamp":
    case "signal":
      return current.stage==="normal" || current.stage==="restored"
        ? change({stage:"alert",fault:action.type}) : road;
    case "dispatch": return current.stage==="alert" ? change({...current,stage:"assigned"}) : road;
    case "repair": return current.stage==="assigned" || current.stage==="retry" ? change({...current,stage:"testing"}) : road;
    case "verify": return current.stage==="testing" ? change({...current,stage:"restored"}) : road;
    case "fail": return current.stage==="testing" ? change({...current,stage:"retry"}) : road;
  }
}

export function isOpen(light:Light) {
  return light.stage!=="normal" && light.stage!=="restored";
}

// The illustration shows the street. The panel only shows what reached the operator.
export function reading(light:Light) {
  const pending = light.stage==="testing";
  const open = isOpen(light);
  const missing = open && "fault" in light && light.fault==="signal";
  const dark = open && !missing && !pending;
  return {
    open, dark, missing,
    power:pending ? "Checking" : missing ? "Unknown" : dark ? "0 W" : "60 W",
    link:pending ? "Checking" : missing ? "Offline" : "Online",
    crew:!open ? "None" : missing ? "Network" : "Lighting",
    label:light.stage==="normal" ? "Operational" : light.stage==="restored" ? "Verified" :
      light.stage==="retry" ? "Check failed" : pending ? "Awaiting check" : light.stage==="assigned" ? "Crew assigned" :
      missing ? "Signal lost" : "Lamp out",
  };
}
