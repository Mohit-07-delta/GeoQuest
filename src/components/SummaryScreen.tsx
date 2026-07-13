import type { GameState } from '../types';

export function SummaryScreen({ state, onPlayAgain }: { state: GameState, onPlayAgain: () => void }) {
  return (
    <div className="w-full max-w-2xl mx-auto p-8 bg-slate-800 rounded-xl shadow-2xl border border-slate-700/50">
      <h1 className="text-4xl font-bold text-center mb-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
        Game Complete
      </h1>
      
      <div className="bg-slate-900/80 rounded-2xl p-8 mb-10 text-center border border-slate-800 shadow-inner">
        <div className="text-slate-400 text-sm uppercase tracking-widest font-bold mb-3">Final Score</div>
        <div className="text-7xl font-mono font-bold text-emerald-400 drop-shadow-sm">
          {state.score.toLocaleString()}
        </div>
      </div>

      <div className="space-y-3 mb-10">
        {state.guesses.map((guess, index) => (
          <div key={index} className="flex justify-between items-center bg-slate-900/50 p-5 rounded-lg border border-slate-700/50 hover:bg-slate-800 transition-colors">
            <div className="text-slate-400 font-bold uppercase tracking-wider text-sm">Round {index + 1}</div>
            <div className="font-mono text-slate-300 text-lg">{guess.distanceKm.toLocaleString(undefined, {maximumFractionDigits: 0})} km</div>
            <div className="font-mono font-bold text-emerald-400 w-28 text-right text-lg">+{guess.points.toLocaleString()}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-4">
        <button 
          onClick={onPlayAgain}
          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-5 px-6 rounded-xl shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)] transition-all active:scale-95 text-xl tracking-wide"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}
