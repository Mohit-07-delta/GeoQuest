export const MAX_SCORE_PER_ROUND = 5000;

// Exported separately so it's tunable later.
// k = 2.5 means distance of 2000km yields a score of 0 (5000 - 2.5 * 2000 = 0).
// Distances < 5km will still score nearly 5000 (e.g. 5000 - 12.5 = 4987 points).
export const DECAY_CONSTANT_K = 2.5; 

export function calculateScore(distanceKm: number): number {
  const score = MAX_SCORE_PER_ROUND - (DECAY_CONSTANT_K * distanceKm);
  return Math.max(0, Math.round(score));
}
