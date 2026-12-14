import { useSyncExternalStore } from 'react';
import { createFavoritesStore, FAVORITES_KEY } from '../utils/favorites.js';

const store = createFavoritesStore(() => window.localStorage);
if (typeof window !== 'undefined') {
  window.addEventListener('storage', event => {
    if (event.key === FAVORITES_KEY || event.key === null) store.refresh();
  });
}
export function useFavorites() {
  const favorites = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  return { favorites, toggleFavorite: store.toggle };
}
