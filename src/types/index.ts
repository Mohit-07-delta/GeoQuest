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
  locations: Location[];
  round: number;
  score: number;
  guesses: RoundResult[];
}
