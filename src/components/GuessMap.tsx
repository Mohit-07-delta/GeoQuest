import { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import type { Guess } from '../types';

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

export default function GuessMap({ onGuessSubmit }: { onGuessSubmit: (g: Guess) => void }) {
  const [guess, setGuess] = useState<Guess | null>(null);

  return (
    <div className="relative w-full h-full flex flex-col">
      <MapContainer 
        center={[20, 0]} 
        zoom={2} 
        className="w-full h-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapClickHandler onLocationSelect={setGuess} />
        {guess && <Marker position={[guess.lat, guess.lng]} />}
      </MapContainer>
      
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 w-full px-6 max-w-md">
        <button 
          onClick={() => guess && onGuessSubmit(guess)}
          disabled={!guess}
          className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-bold py-4 px-6 rounded-lg shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)] disabled:shadow-none transition-all active:scale-95"
        >
          Guess Location
        </button>
      </div>
    </div>
  );
}
