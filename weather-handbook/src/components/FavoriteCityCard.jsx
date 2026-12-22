import { Trash2, ArrowRight } from 'lucide-react';

export function FavoriteCityCard({ city, onOpen, onRemove }) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-700 bg-slate-800/70 p-4 transition hover:border-sky-500/60">
      <div>
        <h3 className="text-lg font-semibold text-white">{city.name}</h3>
        <p className="text-sm text-slate-400">
          {[city.admin1, city.country].filter(Boolean).join(', ')}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {city.latitude.toFixed(2)}°N, {city.longitude.toFixed(2)}°E
        </p>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2">
        <button
          onClick={() => onOpen(city)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-sky-500 px-3 py-2 text-sm font-medium text-white hover:bg-sky-400"
        >
          Xem dự báo <ArrowRight className="h-4 w-4" />
        </button>
        <button
          onClick={() => onRemove(city)}
          title="Xóa khỏi yêu thích"
          className="rounded-xl border border-slate-600 p-2 text-slate-400 hover:border-red-500/50 hover:text-red-300"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}