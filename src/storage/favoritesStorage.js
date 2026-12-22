const STORAGE_KEY = 'weather_handbook_favorites_v1';

export function getFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveFavorites(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function toggleFavorite(city) {
  const current = getFavorites();
  const exists = current.some((item) => String(item.id) === String(city.id));
  const next = exists
    ? current.filter((item) => String(item.id) !== String(city.id))
    : [city, ...current];
  saveFavorites(next);
  return next;
}

export function getCityById(id) {
  return getFavorites().find((item) => String(item.id) === String(id)) ?? null;
}