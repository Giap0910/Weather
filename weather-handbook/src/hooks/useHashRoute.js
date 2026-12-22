import { useEffect, useState } from 'react';

function parseHash() {
  const hash = window.location.hash || '#/';
  const match = hash.match(/^#\/city\/([^/?#]+)/);
  if (match) return { page: 'detail', cityId: decodeURIComponent(match[1]) };
  return { page: 'home', cityId: null };
}

export function useHashRoute() {
  const [route, setRoute] = useState(parseHash);

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextHash) => {
    window.location.hash = nextHash;
  };

  return { ...route, navigate };
}