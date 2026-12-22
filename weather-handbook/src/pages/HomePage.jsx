import { useEffect, useState } from 'react';
import { searchCities } from '../api/openMeteo';
import { StateBanner } from '../components/StateBanner';

export function HomePage({ favorites, onToggleFavorite, onSelectCity }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | loading | error | success
  const [error, setError] = useState('');

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setResults([]);
      setStatus('idle');
      setError('');
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setStatus('loading');
      setError('');
      try {
        const list = await searchCities(q, controller.signal);
        setResults(list);
        setStatus('success');
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Đã xảy ra lỗi khi tìm kiếm.');
        setStatus('error');
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const isSaved = (id) => favorites.some((f) => String(f.id) === String(id));

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
        <label htmlFor="city-search" className="block text-sm font-medium text-slate-300">
          Tìm thành phố
        </label>
        <input
          id="city-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ví dụ: Ha Noi, Da Nang, Tokyo..."
          className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 placeholder-slate-500 outline-none focus:border-sky-500"
        />

        <div className="mt-4">
          {status === 'loading' && (
            <StateBanner type="loading" title="Đang tìm thành phố..." />
          )}

          {status === 'error' && (
            <StateBanner
              type="error"
              title="Lỗi gọi API tìm kiếm"
              message={error}
              onRetry={() => setQuery((prev) => `${prev} `)}
            />
          )}

          {status === 'success' && results.length === 0 && (
            <StateBanner
              type="empty"
              title="Không có kết quả"
              message="Thử nhập tên thành phố khác (không dấu hoặc tiếng Anh)."
            />
          )}

          {status === 'success' && results.length > 0 && (
            <ul className="divide-y divide-slate-800 rounded-xl border border-slate-800 bg-slate-950">
              {results.map((city) => {
                const payload = {
                  id: String(city.id),
                  name: city.name,
                  admin1: city.admin1 ?? '',
                  country: city.country ?? '',
                  latitude: city.latitude,
                  longitude: city.longitude,
                };
                const saved = isSaved(payload.id);

                return (
                  <li
                    key={payload.id}
                    className="flex flex-wrap items-center justify-between gap-3 p-4"
                  >
                    <div>
                      <p className="font-semibold text-white">{payload.name}</p>
                      <p className="text-sm text-slate-400">
                        {[payload.admin1, payload.country].filter(Boolean).join(', ')}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(payload)}
                        className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                          saved
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                            : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                        }`}
                      >
                        {saved ? 'Đã lưu' : 'Lưu yêu thích'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectCity(payload)}
                        className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-500"
                      >
                        Xem dự báo
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-white">
          Thành phố yêu thích ({favorites.length})
        </h2>

        {favorites.length === 0 ? (
          <StateBanner
            type="empty"
            title="Chưa có thành phố nào được lưu"
            message="Hãy tìm và bấm Lưu yêu thích ở trên để lưu vào sổ tay."
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {favorites.map((city) => (
              <div
                key={city.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-5"
              >
                <div>
                  <h3 className="text-lg font-semibold text-white">{city.name}</h3>
                  <p className="text-sm text-slate-400">
                    {[city.admin1, city.country].filter(Boolean).join(', ')}
                  </p>
                </div>

                <div className="mt-5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectCity(city)}
                    className="flex-1 rounded-lg bg-sky-600 px-3 py-2 text-sm font-medium text-white hover:bg-sky-500"
                  >
                    Xem dự báo
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(city)}
                    className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}