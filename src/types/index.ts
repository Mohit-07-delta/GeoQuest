export interface Location {
  id: string;
  imageUrl: string;
  lat: number;
  lng: number;
  attribution: string;
}

export interface Guess {
  lat: number;
  lng: number;
}

export interface RoundResult {
  actual: Location;
  guess: Guess;
  distanceKm: number;
  points: number;
}

export interface GameState {
  currentRound: number; // 1-5
  score: number;
  guesses: RoundResult[];
  currentLocation: Location | null;
  roundLocations: Location[];
  gamePhase: 'playing' | 'result' | 'summary' | 'idle';
}
