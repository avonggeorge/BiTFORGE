export const serverLimit = 100;

export type Setup = {
  traffic: number;
  outage: boolean;
  extra: boolean;
};

// A steady-state snapshot. Traffic is evenly distributed across healthy servers.
// Whole requests left over after division go to the first available servers.
export function distribute({ traffic, outage, extra }: Setup) {
  const online = [true, !outage, true, extra];
  const count = online.filter(Boolean).length;
  const capacity = count * serverLimit;
  const served = Math.min(capacity, traffic);
  const base = Math.floor(served / count);
  let remainder = served % count;
  const loads = online.map(active => {
    if (!active) return null;
    if (remainder === 0) return base;
    remainder -= 1;
    return base + 1;
  });
  return { loads, count, capacity, served, excess: traffic - served };
}
