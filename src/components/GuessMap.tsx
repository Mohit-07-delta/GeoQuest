import { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import type { Guess } from '../types';
import { useGame } from '../context/GameContext';

// Fix Leaflet's default icon issue in React
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function MapClickHandler({ onLocationSelect }: { onLocationSelect: (g: Guess) => void }) {
  useMapEvents({
    click(e) {
      onLocationSelect({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
}

export default function GuessMap() {
  const { dispatch } = useGame();
  const [guess, setGuess] = useState<Guess | null>(null);
  const [expanded, setExpanded] = useState(false);

  const handleSubmit = () => {
    if (guess) {
      dispatch({ type: 'SUBMIT_GUESS', payload: guess });
      setGuess(null);
      setExpanded(false);
    }
  };

  return (
    <div 
      className={`relative w-full transition-all duration-300 flex flex-col ${expanded ? 'fixed inset-0 z-50 md:relative' : 'h-full'}`}
    >
      {/* Mobile Handle to expand/collapse */}
      <div 
        className="md:hidden h-10 bg-slate-800 flex items-center justify-center cursor-pointer border-b border-slate-700 shrink-0"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="w-12 h-1.5 bg-slate-600 rounded-full"></div>
      </div>
      
      <div className="relative flex-grow w-full z-0">
        <MapContainer 
          center={[20, 0]} 
          zoom={2} 
          className="w-full h-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapClickHandler onLocationSelect={setGuess} />
          {guess && <Marker position={[guess.lat, guess.lng]} />}
        </MapContainer>
      </div>
      
      <div className={`absolute left-1/2 -translate-x-1/2 z-10 w-full px-6 max-w-md ${expanded ? 'bottom-8' : 'bottom-6 md:bottom-8'}`}>
        <button 
          onClick={handleSubmit}
          disabled={!guess}
          className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-bold py-4 px-6 rounded shadow-lg transition-colors"
        >
          Guess
        </button>
      </div>
    </div>
  );
}
