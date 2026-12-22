import { useEffect, useState } from 'react';
import { fetchForecast } from '../api/openMeteo';
import { StateBanner } from '../components/StateBanner';
import { describeWeather } from '../utils/weatherCode';

export function CityDetailPage({ city, onBack }) {
  const [forecast, setForecast] = useState(null);
  const [status, setStatus] = useState('loading'); // loading | error | success
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!city) return;
    const controller = new AbortController();

    async function load() {
      setStatus('loading');
      setError('');
      try {
        const data = await fetchForecast(
          { lat: city.latitude, lon: city.longitude },
          controller.signal
        );
        setForecast(data);
        setStatus('success');
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Không thể tải dữ liệu thời tiết.');
        setStatus('error');
      }
    }

    load();
    return () => controller.abort();
  }, [city, reloadKey]);

  if (!city) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={onBack}
          className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200 hover:bg-slate-800"
        >
          ← Quay lại danh sách
        </button>
        <StateBanner
          type="empty"
          title="Không tìm thấy thành phố"
          message="Thành phố này chưa được lưu trong sổ tay. Hãy quay lại và chọn lại."
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="mb-2 rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-200 hover:bg-slate-800"
          >
            ← Quay lại
          </button>
          <h2 className="text-2xl font-bold text-white">{city.name}</h2>
          <p className="text-sm text-slate-400">
            {[city.admin1, city.country].filter(Boolean).join(', ')}
          </p>
        </div>
      </div>

      {status === 'loading' && (
        <StateBanner type="loading" title="Đang tải dự báo thời tiết..." />
      )}

      {status === 'error' && (
        <StateBanner
          type="error"
          title="Không tải được dự báo"
          message={error}
          onRetry={() => setReloadKey((k) => k + 1)}
        />
      )}

      {status === 'success' && forecast && (
        <>
          <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="text-xs text-slate-400">Nhiệt độ hiện tại</p>
              <p className="mt-1 text-2xl font-bold text-sky-400">
                {forecast.current?.temperature_2m ?? '--'}°C
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="text-xs text-slate-400">Trạng thái</p>
              <p className="mt-1 text-lg font-semibold text-white">
                {describeWeather(forecast.current?.weather_code)}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="text-xs text-slate-400">Độ ẩm</p>
              <p className="mt-1 text-2xl font-bold text-white">
                {forecast.current?.relative_humidity_2m ?? '--'}%
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="text-xs text-slate-400">Tốc độ gió</p>
              <p className="mt-1 text-2xl font-bold text-white">
                {forecast.current?.wind_speed_10m ?? '--'} km/h
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <h3 className="mb-4 text-lg font-semibold text-white">Dự báo 7 ngày tới</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {forecast.daily?.time?.map((day, idx) => (
                <div
                  key={day}
                  className="rounded-xl border border-slate-800 bg-slate-950 p-4"
                >
                  <p className="text-sm font-medium text-slate-300">{day}</p>
                  <p className="mt-1 text-sm text-sky-300">
                    {describeWeather(forecast.daily.weather_code[idx])}
                  </p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    {forecast.daily.temperature_2m_min[idx]}° –{' '}
                    {forecast.daily.temperature_2m_max[idx]}°C
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Khả năng mưa: {forecast.daily.precipitation_probability_max[idx]}%
                  </p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}