import { Search, Bookmark, BookmarkCheck } from 'lucide-react';

export function CitySearchBox({
  query,
  onQueryChange,
  results,
  status,
  errorMsg,
  favoriteIds,
  onToggleFavorite,
  onOpenCity,
  onRetry,
}) {
  return (
    <section className="rounded-2xl border border-slate-700/80 bg-slate-800/70 p-5">
      <label className="mb-2 block text-sm font-medium text-slate-200">
        Tìm thành phố
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-3 h-5 w-5 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Nhập tên thành phố (VD: Hà Nội, Đà Nẵng, Tokyo...)"
          className="w-full rounded-xl border border-slate-600 bg-slate-900 py-2.5 pl-10 pr-4 text-slate-100 placeholder-slate-500 outline-none focus:border-sky-500"
        />
      </div>

      <div className="mt-4">
        {status === 'loading' && (
          <p className="text-sm text-slate-400">Đang tìm kiếm...</p>
        )}
        {status === 'error' && (
          <div className="flex items-center justify-between rounded-lg bg-red-500/10 p-3 text-sm text-red-200">
            <span>{errorMsg}</span>
            <button onClick={onRetry} className="underline hover:text-white">
              Thử lại
            </button>
          </div>
        )}
        {status === 'empty' && query.trim() && (
          <p className="text-sm text-slate-400">Không tìm thấy thành phố phù hợp.</p>
        )}
        {results.length > 0 && (
          <ul className="divide-y divide-slate-700/60 overflow-hidden rounded-xl border border-slate-700 bg-slate-900/60">
            {results.map((city) => {
              const saved = favoriteIds.has(String(city.id));
              return (
                <li
                  key={city.id}
                  className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-slate-800/80"
                >
                  <button
                    onClick={() => onOpenCity(city)}
                    className="flex-1 text-left"
                  >
                    <p className="font-medium text-white">{city.name}</p>
                    <p className="text-xs text-slate-400">
                      {[city.admin1, city.country].filter(Boolean).join(', ')}
                    </p>
                  </button>
                  <button
                    onClick={() => onToggleFavorite(city)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      saved
                        ? 'bg-amber-500/20 text-amber-300 hover:bg-amber-500/30'
                        : 'bg-sky-500/20 text-sky-300 hover:bg-sky-500/30'
                    }`}
                  >
                    {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                    {saved ? 'Đã lưu' : 'Lưu'}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}