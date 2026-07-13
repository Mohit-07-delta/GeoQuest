import React, { createContext, useReducer, useContext } from 'react';
import type { Location, RoundResult, GameState } from '../types';
import locationsData from '../data/locations.json';
import { pickLocations } from '../lib/randomizer';

type GameAction =
  | { type: 'START_GAME' }
  | { type: 'SUBMIT_GUESS'; payload: RoundResult }
  | { type: 'NEXT_ROUND' };

interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}

const initialState: GameState = {
  locations: [],
  round: 1,
  score: 0,
  guesses: [],
};

export const GameContext = createContext<GameContextType | undefined>(undefined);

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME': {
      const selected = pickLocations(locationsData as Location[], 5);
      return {
        locations: selected,
        round: 1,
        score: 0,
        guesses: [],
      };
    }
    case 'SUBMIT_GUESS': {
      return {
        ...state,
        score: state.score + action.payload.points,
        guesses: [...state.guesses, action.payload],
      };
    }
    case 'NEXT_ROUND': {
      return {
        ...state,
        round: state.round + 1,
      };
    }
    default:
      return state;
  }
}

export function GameProvider({ children }: { children: React.ReactNode }) {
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
