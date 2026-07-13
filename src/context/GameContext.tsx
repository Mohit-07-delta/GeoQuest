import React, { createContext, useReducer, useContext, type ReactNode } from 'react';
import type { Location, RoundResult, GameState, Guess } from '../types';
import locationsData from '../data/locations.json';
import { pickRounds } from '../lib/randomizer';
import { calculateDistance } from '../lib/haversine';
import { calculateScore } from '../lib/scoring';

type GameAction =
  | { type: 'START_GAME' }
  | { type: 'SUBMIT_GUESS'; payload: Guess }
  | { type: 'NEXT_ROUND' }
  | { type: 'RESET_GAME' };

interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}

const initialState: GameState = {
  currentRound: 1,
  score: 0,
  guesses: [],
  currentLocation: null,
  roundLocations: [],
  gamePhase: 'idle',
};

export const GameContext = createContext<GameContextType | undefined>(undefined);

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME':
    case 'RESET_GAME': {
      const selected = pickRounds(locationsData as Location[], 5);
      return {
        ...initialState,
        roundLocations: selected,
        currentLocation: selected[0] || null,
        gamePhase: 'playing',
      };
    }
    case 'SUBMIT_GUESS': {
      if (state.gamePhase !== 'playing' || !state.currentLocation) {
        return state;
      }
      
      const distanceKm = calculateDistance(
        state.currentLocation.lat,
        state.currentLocation.lng,
        action.payload.lat,
        action.payload.lng
      );
      
      const points = calculateScore(distanceKm);
      
      const roundResult: RoundResult = {
        actual: state.currentLocation,
        guess: action.payload,
        distanceKm,
        points,
      };

      return {
        ...state,
        score: state.score + points,
        guesses: [...state.guesses, roundResult],
        gamePhase: 'result',
      };
    }
    case 'NEXT_ROUND': {
      if (state.gamePhase !== 'result') return state;
      
      if (state.currentRound >= 5) {
        return {
          ...state,
          gamePhase: 'summary',
        };
      }
      
      const nextRound = state.currentRound + 1;
      return {
        ...state,
        currentRound: nextRound,
        currentLocation: state.roundLocations[nextRound - 1],
        gamePhase: 'playing',
      };
    }
    default:
      return state;
  }
}

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
