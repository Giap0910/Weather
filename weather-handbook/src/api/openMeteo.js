export async function searchCities(query, signal) {
  const q = query.trim();
  if (!q) return [];
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=vi`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Không tìm được thành phố (HTTP ${res.status})`);
  const data = await res.json();
  return data.results ?? [];
}

export async function fetchForecast({ lat, lon }, signal) {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    timezone: 'auto',
    forecast_days: '7',
  });
  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { signal });
  if (!res.ok) throw new Error(`Không tải được dự báo (HTTP ${res.status})`);
  return res.json();
}