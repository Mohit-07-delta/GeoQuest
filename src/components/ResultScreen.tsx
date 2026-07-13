import { MapContainer, TileLayer, Marker, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import type { RoundResult } from '../types';
import { useEffect } from 'react';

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

function MapBounds({ result }: { result: RoundResult }) {
  const map = useMap();
  useEffect(() => {
    const bounds = L.latLngBounds(
      [result.actual.lat, result.actual.lng],
      [result.guess.lat, result.guess.lng]
    );
    map.fitBounds(bounds, { padding: [50, 50] });
  }, [map, result]);
  return null;
}

export function ResultScreen({ result, onNextRound }: { result: RoundResult, onNextRound: () => void }) {
  let badgeColor = "bg-rose-500 text-rose-50";
  if (result.points > 4000) badgeColor = "bg-emerald-500 text-emerald-50";
  else if (result.points >= 1500) badgeColor = "bg-amber-500 text-amber-950";

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col bg-slate-800 rounded-xl shadow-2xl overflow-hidden border border-slate-700/50">
      <div className="flex justify-between items-center p-6 bg-slate-900 border-b border-slate-800">
        <div className="flex flex-col">
          <span className="text-slate-400 text-sm uppercase tracking-wider font-bold mb-1">Distance</span>
          <span className="text-3xl font-bold text-slate-100">{result.distanceKm.toLocaleString(undefined, {maximumFractionDigits: 0})} km</span>
        </div>
        <div className={`text-2xl font-bold px-6 py-2 rounded-lg shadow-inner ${badgeColor}`}>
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
          <MapBounds result={result} />
        </MapContainer>
      </div>

      <div className="p-6 flex justify-end bg-slate-900 border-t border-slate-800">
        <button 
          onClick={onNextRound}
          className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-10 rounded-lg shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)] transition-all active:scale-95 text-lg"
        >
          Next Round ▶
        </button>
      </div>
    </div>
  );
}
