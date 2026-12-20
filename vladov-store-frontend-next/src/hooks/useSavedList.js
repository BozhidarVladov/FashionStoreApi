import { useEffect, useState } from 'react';

export function useSavedList(key, filter = items => items) {
  const [items, setItems] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      return filter(Array.isArray(saved) ? saved : []);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(items));
    } catch {
      // The store remains usable in memory if browser storage is unavailable.
    }
  }, [key, items]);

  return [items, setItems];
}
