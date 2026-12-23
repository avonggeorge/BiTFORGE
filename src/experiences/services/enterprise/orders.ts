// Local sample amounts in whole naira. One order can be open at a time.
export const unitPrice = 45000;
export const limit = 12;
export const initialStock = 8;
const currency = new Intl.NumberFormat("en-US");
export const money = (amount:number) => "₦" + currency.format(amount);

type Receipt = { id:number; quantity:number; amount:number };
export type Order = {
  stage: "draft" | "reserved" | "invoiced" | "paid";
  id:number;
  quantity:number;
  onHand:number;
  payments:number;
  recent:Receipt[];
};
export const initial:Order = {
  stage:"draft", id:1001, quantity:4, onHand:initialStock, payments:0, recent:[],
};
export type Command = "increase" | "decrease" | "restock" | "reserve" | "release" | "dispatch" | "pay" | "next" | "reset";

export function summary(order: Order) {
  const {stage, onHand, quantity} = order;
  const total = quantity * unitPrice;
  const reserved = stage === "reserved" ? quantity : 0;
  const shortage = stage === "draft" ? Math.max(0,quantity-onHand) : 0;
  const available = onHand - reserved;
  const due = stage === "invoiced" ? total : 0;
  const received = stage === "paid" ? total : 0;
  return { total, reserved, available, shortage, due, received };
}

// Validate each command against the current stage so a repeated click cannot
// dispatch the same goods twice or record the same payment twice.
export function transition(order:Order, command:Command):Order {
  if (command === "reset") return initial;
  const {stage, quantity, onHand, id} = order;
  const {shortage, total} = summary(order);
  if (stage === "draft") {
    if (command === "increase" && quantity < limit) return {...order,quantity:quantity+1};
    if (command === "decrease" && quantity > 1) return {...order,quantity:quantity-1};
    if (command === "restock" && shortage) return {...order,onHand:onHand+shortage};
    if (command === "reserve" && !shortage) return {...order,stage:"reserved"};
  }
  if (stage === "reserved") {
    if (command === "release") return {...order,stage:"draft"};
    if (command === "dispatch") return {...order,stage:"invoiced",onHand:onHand-quantity};
  }
  if (stage === "invoiced" && command === "pay") {
    return {...order,stage:"paid",payments:order.payments+total,
      recent:[{id,quantity,amount:total},...order.recent.slice(0,2)]};
  }
  if (stage === "paid" && command === "next") {
    return {...order,stage:"draft",quantity:1,id:id+1};
  }
  return order;
}
