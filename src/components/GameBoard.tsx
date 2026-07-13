import { useGame } from '../context/GameContext';
import { ImageDisplay } from './ImageDisplay';
import GuessMap from './GuessMap';
import { ResultScreen } from './ResultScreen';
import { SummaryScreen } from './SummaryScreen';
import { calculateDistance } from '../lib/haversine';
import { calculateScore } from '../lib/scoring';
import type { Guess } from '../types';

export function GameBoard() {
  const { state, dispatch } = useGame();

  if (state.locations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-8 p-6 text-center">
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-emerald-400 to-blue-500 tracking-tighter pb-2">
            GeoQuest
          </h1>
          <p className="text-slate-400 text-xl font-medium tracking-wide">Explore the world. Pinpoint the location.</p>
        </div>
        <button 
          onClick={() => dispatch({ type: 'START_GAME' })}
          className="mt-8 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-12 rounded-full text-2xl shadow-[0_4px_20px_rgba(37,99,235,0.4)] hover:shadow-[0_6px_25px_rgba(37,99,235,0.5)] transition-all hover:-translate-y-1 active:translate-y-0 active:scale-95"
        >
          Start Exploring
        </button>
      </div>
    );
  }

  if (state.round > 5) {
    return (
      <div className="w-full min-h-screen p-4 md:p-8 flex items-center justify-center bg-slate-950">
        <SummaryScreen state={state} onPlayAgain={() => dispatch({ type: 'START_GAME' })} />
      </div>
    );
  }

  const isRoundComplete = state.guesses.length === state.round;
  const currentLocation = state.locations[state.round - 1];

  const handleGuessSubmit = (guess: Guess) => {
    const distanceKm = calculateDistance(
      currentLocation.lat,
      currentLocation.lng,
      guess.lat,
      guess.lng
    );
    const points = calculateScore(distanceKm);
    
    dispatch({
      type: 'SUBMIT_GUESS',
      payload: {
        actual: currentLocation,
        guess,
        distanceKm,
        points
      }
    });
  };

  if (isRoundComplete) {
    return (
      <div className="w-full min-h-screen p-4 md:p-8 flex items-center justify-center bg-slate-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950">
        <ResultScreen 
          result={state.guesses[state.round - 1]} 
          onNextRound={() => dispatch({ type: 'NEXT_ROUND' })} 
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row w-full h-screen overflow-hidden bg-slate-950">
      <div className="absolute top-4 left-4 right-4 z-20 pointer-events-none flex justify-between items-start drop-shadow-lg">
        <div className="bg-slate-950/80 px-4 py-2.5 rounded-lg text-sm uppercase tracking-widest font-bold border border-slate-800/60 backdrop-blur-md pointer-events-auto shadow-xl text-slate-300">
          Round <span className="text-white">{state.round}</span> / 5
        </div>
        <div className="bg-slate-950/80 px-5 py-2.5 rounded-lg text-lg font-bold border border-slate-800/60 font-mono text-emerald-400 backdrop-blur-md pointer-events-auto shadow-xl">
          {state.score.toLocaleString()} pts
        </div>
      </div>

      <div className="w-full md:w-[65%] h-[55vh] md:h-full relative shadow-2xl z-10">
        <ImageDisplay location={currentLocation} />
      </div>
      <div className="w-full md:w-[35%] h-[45vh] md:h-full bg-slate-900 border-t md:border-t-0 md:border-l border-slate-800 relative z-0">
        <GuessMap onGuessSubmit={handleGuessSubmit} />
      </div>
    </div>
  );
}
