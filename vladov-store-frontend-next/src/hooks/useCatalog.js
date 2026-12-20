import { useEffect, useState } from 'react';
import { fetchClothes } from '../services/clothesApi';
import { products as demoProducts } from '../products';

export function useCatalog() {
  const [products, setProducts] = useState(demoProducts);
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetchClothes(controller.signal)
      .then(items => {
        if (controller.signal.aborted) return;
        setProducts(items);
        setStatus('live');
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setProducts(demoProducts);
        setStatus('demo');
      });
    return () => controller.abort();
  }, [attempt]);

  function retry() { setStatus('loading'); setAttempt(value => value + 1); }
  async function refresh() {
    try { setProducts(await fetchClothes()); } catch { /* Keep the last loaded catalog. */ }
  }
  return { products, status, retry, refresh };
}
