export const MAX_SCORE_PER_ROUND = 5000;

export function calculateScore(distanceKm: number): number {
  // Score decays linearly. Max score 5000, 0 points beyond 2000km.
  // 5000 - k * 2000 = 0 => k = 2.5
  const k = 2.5;
  const score = Math.max(0, MAX_SCORE_PER_ROUND - k * distanceKm);
  return Math.round(score);
}
