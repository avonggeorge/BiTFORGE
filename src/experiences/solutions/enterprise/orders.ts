// Fictional branch records. All amounts are whole naira, with no tax or delivery charges.
export const orders = [
  {
    id: "ABJ-041", branch: "Abuja", item: "Network switches", quantity: 12, unit: 75000,
    shipped: 10, billed: 900000, paid: 750000, issue: "Partial delivery",
    evidence: "The customer cancelled the two switches that never shipped. Finance approved a credit for both units.",
    action: "Apply approved credit", adjustment: "credit",
    outcome: "The credit covers both cancelled units. The original invoice stays on file alongside the credit note.",
  },
  {
    id: "KAN-026", branch: "Kano", item: "Access points", quantity: 8, unit: 60000,
    shipped: 8, billed: 480000, paid: 300000, issue: "Unmatched payment",
    evidence: "A second transfer of ₦180,000 arrived without an order number. Finance verified the payer and confirmed receipt K-52 belongs to this order.",
    action: "Link receipt K-52", adjustment: "receipt", receipt: 180000,
    outcome: "Both receipts now appear on the order. Linking the second transfer leaves the bank balance unchanged.",
  },
  {
    id: "LOS-018", branch: "Lagos", item: "Branch routers", quantity: 4, unit: 110000,
    shipped: 4, billed: 880000, paid: 440000, issue: "Duplicate invoice",
    evidence: "Two invoices reference the same signed delivery note. Finance confirmed the second invoice was a duplicate and approved its reversal.",
    action: "Reverse duplicate", adjustment: "reversal",
    outcome: "Only the first invoice counts towards the balance. The reversal keeps a record of the duplicate for review.",
  },
] as const;

export type Order = (typeof orders)[number];

export function reconcile(order: Order, applied: boolean) {
  const delivered = order.shipped * order.unit;
  const correction = order.adjustment === "receipt" ? order.receipt : order.billed - delivered;
  const billed = order.billed - (applied && order.adjustment !== "receipt" ? correction : 0);
  const paid = order.paid + (applied && order.adjustment === "receipt" ? correction : 0);
  return {delivered, billed, paid, correction, balance: billed - paid,
    matched: delivered === billed && billed === paid};
}

export function naira(value: number) {
  return "₦" + value.toLocaleString("en-GB");
}
