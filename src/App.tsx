import { GameProvider } from './context/GameContext';
import { GameBoard } from './components/GameBoard';

function App() {
  return (
    <GameProvider>
      <div className="w-full min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center">
        <GameBoard />
      </div>
    </GameProvider>
  );
}

export default App;
