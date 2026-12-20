import { useMemo, useState } from 'react';

export function useCatalogFilters(products, favorites) {
  const [category, setCategory] = useState('Всички');
  const [brand, setBrand] = useState('');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const categories = ['Всички', ...new Set(products.map(product => product.category))];
  const brands = [...new Set(products.map(product => product.brand))];
  const visibleProducts = useMemo(() => {
    const search = query.trim().toLocaleLowerCase();
    const result = products.filter(product =>
      (category === 'Всички' || product.category === category) &&
      (!brand || product.brand === brand) &&
      (!onlyFavorites || favorites.includes(product.id)) &&
      (product.name + ' ' + product.brand).toLocaleLowerCase().includes(search)
    );
    if (sort === 'asc') result.sort((a, b) => a.price - b.price);
    if (sort === 'desc') result.sort((a, b) => b.price - a.price);
    return result;
  }, [products, category, brand, query, sort, onlyFavorites, favorites]);

  function resetFilters() {
    setCategory('Всички');
    setBrand('');
    setQuery('');
    setOnlyFavorites(false);
  }

  return { categories, brands, category, setCategory, brand, setBrand, query, setQuery,
    sort, setSort, onlyFavorites, setOnlyFavorites, visibleProducts, resetFilters };
}
