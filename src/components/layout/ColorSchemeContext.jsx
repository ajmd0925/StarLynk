import { createContext, useContext, useLayoutEffect, useState } from 'react';

export const schemes = [
  { id: 'black', label: '黑', color: '#000000' },
  { id: 'white', label: '白', color: '#FFFFFF' },
];
const schemeKey = 'starlynk-color-scheme';
const ColorSchemeContext = createContext(null);

export function ColorSchemeProvider({ children }) {
  const [scheme, setScheme] = useState(() => {
    try {
      const saved = localStorage.getItem(schemeKey);
      return schemes.some(item => item.id === saved) ? saved : 'black';
    } catch { return 'black'; }
  });
  useLayoutEffect(() => {
    document.documentElement.dataset.scheme = scheme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', schemes.find(item => item.id === scheme).color);
    try { localStorage.setItem(schemeKey, scheme); } catch { /* The palette still works when storage is unavailable. */ }
  }, [scheme]);
  return <ColorSchemeContext.Provider value={{ scheme, setScheme }}>{children}</ColorSchemeContext.Provider>;
}

export const useColorScheme = () => useContext(ColorSchemeContext);
