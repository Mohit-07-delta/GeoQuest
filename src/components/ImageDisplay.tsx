import type { Location } from '../types';

export function ImageDisplay({ location }: { location: Location }) {
  return (
    <div className="relative w-full h-full bg-slate-900 overflow-hidden">
      <img 
        src={location.imageUrl} 
        alt={location.attribution} 
        className="w-full h-full object-cover"
      />
      <div className="absolute bottom-4 left-4 bg-slate-950/80 text-slate-300 text-sm px-3 py-1.5 rounded border border-slate-800/50 backdrop-blur-sm">
        {location.attribution}
      </div>
    </div>
  );
}
