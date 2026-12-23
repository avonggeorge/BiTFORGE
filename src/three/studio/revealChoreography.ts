/** Chapter-space coordinates (homepage scroll progress * 5). */
export const REVEAL_START = 1.5;
export const REVEAL_END = 2.53;
export const REVEAL_LOCK = 1.96;
export const REVEAL_HOLD_END = 2.32;

export const revealCapabilities = [
  { label: 'Network infrastructure', href: '/services/network-infrastructure', color: '#53dbff', kind: 'network', x: -1.72, y: 1.28 },
  { label: 'Software engineering', href: '/services/software-engineering', color: '#a78bfa', kind: 'software', x: -1.84, y: 0 },
  { label: 'IT operations', href: '/services/managed-services', color: '#56e7ae', kind: 'automation', x: -1.72, y: -1.28 },
  { label: 'Cloud computing', href: '/services/cloud-infrastructure', color: '#72a9ff', kind: 'cloud', x: 1.72, y: 1.28 },
  { label: 'Cybersecurity', href: '/services/cybersecurity', color: '#ffbf68', kind: 'security', x: 1.84, y: 0 },
  { label: 'Artificial intelligence', href: '/services/artificial-intelligence', color: '#eb89ff', kind: 'ai', x: 1.72, y: -1.28 },
] as const;

export type RevealCapability = (typeof revealCapabilities)[number];
export function revealEase(p: number, a: number, b: number): number {
  const t = Math.max(0, Math.min(1, (p - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
export function revealVisibility(p: number): number {
  return revealEase(p, 1.47, 1.70) * (1 - revealEase(p, REVEAL_HOLD_END, REVEAL_END));
}
export function revealDeck(p: number): number { return revealEase(p, 1.52, 1.78); }
export function revealCore(p: number): number { return revealEase(p, 1.57, 1.82); }
export function revealModule(p: number, index: number): number {
  const order = [0, 2, 4, 1, 3, 5][index] ?? 0;
  return revealEase(p, 1.64 + order * .019, 1.86 + order * .019);
}
export function revealConnections(p: number, index: number): number {
  const order = [0, 2, 4, 1, 3, 5][index] ?? 0;
  return revealEase(p, 1.72 + order * .020, 1.89 + order * .014);
}
export function revealParticleVeil(p: number): number {
  return revealEase(p, 1.53, 1.9) * (1 - revealEase(p, 2.34, REVEAL_END));
}
export function revealCopy(p: number): number { return revealEase(p, 1.69, REVEAL_LOCK); }
export function revealEnergize(p: number): number { return revealEase(p, 1.78, REVEAL_LOCK); }
