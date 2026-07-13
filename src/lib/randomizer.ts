import type { Location } from '../types';

export function pickLocations(allLocations: Location[], count: number = 5): Location[] {
  const shuffled = [...allLocations].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}
