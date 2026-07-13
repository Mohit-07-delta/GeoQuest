import { MapContainer, TileLayer, Marker, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect } from 'react';
import { useGame } from '../context/GameContext';

// Fix Leaflet's default icon issue in React
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom red icon for actual location
const actualIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

function MapBounds({ actual, guess }: { actual: {lat: number, lng: number}, guess: {lat: number, lng: number} }) {
  const map = useMap();
  useEffect(() => {
    const bounds = L.latLngBounds([actual.lat, actual.lng], [guess.lat, guess.lng]);
    map.fitBounds(bounds, { padding: [50, 50] });
  }, [map, actual, guess]);
  return null;
}

export function ResultScreen() {
  const { state, dispatch } = useGame();
  const result = state.guesses[state.guesses.length - 1];
  
  if (!result) return null;

  let badgeColor = "bg-rose-500 text-rose-50";
  if (result.points > 4000) badgeColor = "bg-emerald-500 text-emerald-50";
  else if (result.points >= 1500) badgeColor = "bg-amber-500 text-amber-950";

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col bg-slate-800 rounded shadow-xl overflow-hidden border border-slate-700">
      <div className="flex justify-between items-center p-4 bg-slate-900 border-b border-slate-700">
        <div className="text-xl font-bold">Distance: {result.distanceKm.toLocaleString(undefined, {maximumFractionDigits: 0})} km</div>
        <div className={`text-xl font-bold px-4 py-1 rounded ${badgeColor}`}>
          +{result.points.toLocaleString()} pts
        </div>
      </div>
      
      <div className="h-[50vh] relative z-0">
        <MapContainer 
          zoomControl={false}
          dragging={false}
          scrollWheelZoom={false}
          doubleClickZoom={false}
          className="w-full h-full"
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <Marker position={[result.actual.lat, result.actual.lng]} icon={actualIcon} />
          <Marker position={[result.guess.lat, result.guess.lng]} />
          <Polyline 
            positions={[
              [result.actual.lat, result.actual.lng],
              [result.guess.lat, result.guess.lng]
            ]} 
            dashArray="10, 10"
            color="black"
            weight={3}
          />
          <Polyline 
            positions={[
              [result.actual.lat, result.actual.lng],
              [result.guess.lat, result.guess.lng]
            ]} 
            dashArray="10, 10"
            color="white"
            weight={1.5}
          />
          <MapBounds actual={result.actual} guess={result.guess} />
        </MapContainer>
      </div>

      <div className="p-4 flex justify-end bg-slate-900">
        <button 
          onClick={() => dispatch({ type: 'NEXT_ROUND' })}
          className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded transition-colors"
        >
          Next Round ▶
        </button>
      </div>
    </div>
  );
}
