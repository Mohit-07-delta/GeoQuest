import { useGame } from '../context/GameContext';

export function SummaryScreen() {
  const { state, dispatch } = useGame();

  const handleShare = () => {
    alert("Share score functionality coming in Phase 3!");
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-slate-800 rounded shadow-xl border border-slate-700">
      <h1 className="text-4xl font-bold text-center mb-8">Game Complete</h1>
      
      <div className="bg-slate-900 rounded p-6 mb-8 text-center border border-slate-700">
        <div className="text-slate-400 text-sm uppercase tracking-wider mb-2">Final Score</div>
        <div className="text-6xl font-mono text-emerald-400 font-bold">
          {state.score.toLocaleString()}
        </div>
      </div>

      <div className="space-y-2 mb-8">
        {state.guesses.map((guess, index) => (
          <div key={index} className="flex justify-between items-center bg-slate-900 p-4 rounded border border-slate-700">
            <div className="text-slate-400 font-bold">Round {index + 1}</div>
            <div className="font-mono text-slate-300">{guess.distanceKm.toLocaleString(undefined, {maximumFractionDigits: 0})} km</div>
            <div className="font-mono font-bold text-emerald-400 w-24 text-right">{guess.points.toLocaleString()} pts</div>
          </div>
        ))}
      </div>

      <div className="flex gap-4 flex-col sm:flex-row">
        <button 
          onClick={() => dispatch({ type: 'RESET_GAME' })}
          className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-6 rounded transition-colors"
        >
          Play Again
        </button>
        <button 
          onClick={handleShare}
          className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-4 px-6 rounded transition-colors"
        >
          Share Score
        </button>
      </div>
    </div>
  );
}
