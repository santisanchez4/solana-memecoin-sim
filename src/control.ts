import type { Candidate } from "./types.ts";

/** Mulberry32: PRNG determinista de 32 bits. */
export function mulberry32(state: number): { next: () => number; state: () => number } {
  let t = state >>> 0;
  return {
    next: () => {
      t += 0x6d2b79f5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    },
    state: () => t >>> 0,
  };
}

export function pickControlCandidates(
  candidates: Candidate[],
  slots: number,
  rngState: number,
): { picks: Candidate[]; nextState: number } {
  const pool = [...candidates].sort((a, b) => a.pairAddress.localeCompare(b.pairAddress));
  const rng = mulberry32(rngState);
  const picks: Candidate[] = [];
  while (picks.length < slots && pool.length) {
    const idx = Math.floor(rng.next() * pool.length);
    picks.push(pool.splice(idx, 1)[0]);
  }
  return { picks, nextState: rng.state() };
}
