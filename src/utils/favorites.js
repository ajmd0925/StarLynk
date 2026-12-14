// MIT · Copyright (c) 2026 StarLynk · 本站原创
export const FAVORITES_KEY = 'starlynk-favorites';

export function parseFavorites(raw) {
  try {
    const value = JSON.parse(raw);
    return Array.isArray(value) ? [...new Set(value.filter(id => typeof id === 'string' && id.trim()))] : [];
  } catch { return []; }
}

export function toggleFavorite(ids, id) {
  if (typeof id !== 'string' || !id.trim()) return ids;
  return ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id];
}

// In-memory fallback keeps the UI usable when storage is blocked or full.
export function createFavoritesStore(getStorage) {
  let ids = [], persisted = true;
  const listeners = new Set();
  function read() {
    try { return parseFavorites(getStorage().getItem(FAVORITES_KEY)); }
    catch { return ids; }
  }
  ids = read();
  function update(next) {
    if (JSON.stringify(next) === JSON.stringify(ids)) return;
    ids = next;
    listeners.forEach(listener => listener());
  }
  return {
    getSnapshot: () => ids,
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
    refresh() { update(read()); },
    toggle(id) {
      const next = toggleFavorite(persisted ? read() : ids, id);
      try { getStorage().setItem(FAVORITES_KEY, JSON.stringify(next)); persisted = true; }
      catch { persisted = false; }
      update(next);
    },
  };
}
