import { useGame } from '../context/GameContext';
import { ImageDisplay } from './ImageDisplay';
import GuessMap from './GuessMap';
import { ResultScreen } from './ResultScreen';
import { SummaryScreen } from './SummaryScreen';

export function GameBoard() {
  const { state, dispatch } = useGame();

  if (state.gamePhase === 'idle') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-8 p-6 text-center">
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-6xl md:text-8xl font-bold text-slate-50 tracking-tight pb-2">
            GeoQuest
          </h1>
          <p className="text-slate-400 text-xl font-medium tracking-wide">Explore the world. Pinpoint the location.</p>
        </div>
        <button 
          onClick={() => dispatch({ type: 'START_GAME' })}
          className="mt-8 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-12 rounded text-2xl transition-all"
        >
          Start Game
        </button>
      </div>
    );
  }

  if (state.gamePhase === 'summary') {
    return (
      <div className="w-full min-h-screen p-4 md:p-8 flex items-center justify-center">
        <SummaryScreen />
      </div>
    );
  }

  if (state.gamePhase === 'result') {
    return (
      <div className="w-full min-h-screen p-4 md:p-8 flex items-center justify-center">
        <ResultScreen />
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row w-full h-screen overflow-hidden bg-slate-950">
      <div className="absolute top-0 left-0 right-0 p-4 z-20 pointer-events-none flex justify-between items-start drop-shadow-md">
        <div className="bg-slate-900 px-4 py-2 rounded text-lg font-bold border border-slate-700 pointer-events-auto shadow">
          Round {state.currentRound} / 5
        </div>
        <div className="bg-slate-900 px-4 py-2 rounded text-lg font-bold border border-slate-700 font-mono text-emerald-400 pointer-events-auto shadow">
          {state.score.toLocaleString()} pts
        </div>
      </div>

      <div className="w-full md:w-[65%] h-[60vh] md:h-full relative">
        {state.currentLocation && <ImageDisplay location={state.currentLocation} />}
      </div>
      <div className="w-full md:w-[35%] h-[40vh] md:h-full bg-slate-800 border-t md:border-t-0 md:border-l border-slate-700 relative z-10">
        <GuessMap />
      </div>
    </div>
  );
}
