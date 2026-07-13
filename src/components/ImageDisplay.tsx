import type { Location } from '../types';

export function ImageDisplay({ location }: { location: Location }) {
  return (
    <div className="relative w-full h-full bg-slate-950 overflow-hidden">
      <img 
        src={location.imageUrl} 
        alt={location.attribution} 
        className="w-full h-full object-cover"
      />
      <div className="absolute bottom-4 left-4 bg-slate-900/80 text-slate-400 text-sm px-2 py-1 rounded">
        {location.attribution}
      </div>
    </div>
  );
}
