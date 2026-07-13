import type { Location } from '../types';

export function pickRounds(locations: Location[], count: number = 5): Location[] {
  if (!locations || locations.length === 0) {
    return [];
  }
  
  // Handle case where locations array is smaller than requested count
  const safeCount = Math.min(count, locations.length);
  
  // Shuffle using Fisher-Yates to ensure non-repeating random picks
  const shuffled = [...locations];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  return shuffled.slice(0, safeCount);
}

// Re-export as pickLocations to preserve any existing imports just in case
export const pickLocations = pickRounds;
