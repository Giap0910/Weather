import { useState } from 'react';
import { useHashRoute } from './hooks/useHashRoute';
import {
  getCityById,
  getFavorites,
  toggleFavorite,
} from './storage/favoritesStorage';
import { HomePage } from './pages/HomePage';
import { CityDetailPage } from './pages/CityDetailPage';

export default function App() {
  const { page, cityId, navigate } = useHashRoute();
  const [favorites, setFavorites] = useState(getFavorites);
  const [selectedCity, setSelectedCity] = useState(null);

  const handleToggleFavorite = (city) => {
    const next = toggleFavorite(city);
    setFavorites(next);
  };

  const handleSelectCity = (city) => {
    setSelectedCity(city);
    navigate(`#/city/${encodeURIComponent(city.id)}`);
  };

  const activeCity =
    page === 'detail'
      ? (selectedCity && String(selectedCity.id) === String(cityId)
          ? selectedCity
          : getCityById(cityId))
      : null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <header className="mb-8 flex items-center justify-between border-b border-slate-800 pb-4">
        <a
          href="#/"
          className="text-xl font-bold tracking-tight text-white hover:text-sky-400"
        >
          Sổ tay thời tiết
        </a>
        <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300">
          Open-Meteo API
        </span>
      </header>

      <main>
        {page === 'detail' ? (
          <CityDetailPage city={activeCity} onBack={() => navigate('#/')} />
        ) : (
          <HomePage
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectCity={handleSelectCity}
          />
        )}
      </main>
    </div>
  );
}