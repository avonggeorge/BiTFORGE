/**
 * All visual milestones use chapter-space scroll p (homepage progress * 5).
 * Pure functions keep forward/reverse movement identical and allow a hold
 * without pinning, timers, or a second requestAnimationFrame loop.
 */
export const FORGE_START = .5;
export const FORGE_LOCK = .92;
export const FORGE_HOLD_END = 1.34;
export const FORGE_END = 1.53;

export function forgeEase(p: number, start: number, end: number): number {
  const t = Math.max(0, Math.min(1, (p - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

export function forgeVisibility(p: number): number {
  return forgeEase(p, .44, .71) * (1 - forgeEase(p, FORGE_HOLD_END, FORGE_END));
}

export function forgeMaterialization(p: number): number {
  return forgeEase(p, .53, .73);
}

export function forgeAssembly(p: number): number {
  return forgeEase(p, .63, .91);
}

/** 0 in Genesis and after the handoff; 1 throughout the clean emblem hold. */
export function forgeAbsorption(p: number): number {
  return forgeEase(p, .52, .91) * (1 - forgeEase(p, 1.36, FORGE_END));
}

/** Bounded one-shot pulse, determined solely by scroll. */
export function forgeIgnition(p: number): number {
  return forgeEase(p, .91, .956) * (1 - forgeEase(p, 1.02, 1.10));
}

export function forgeIgnitionPosition(p: number): number {
  return -.12 + 1.24 * forgeEase(p, .915, 1.10);
}

export function forgeCopyReveal(p: number): number {
  return forgeEase(p, .71, .95);
}
