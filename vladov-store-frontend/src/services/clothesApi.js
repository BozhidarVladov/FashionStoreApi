import { apiBase } from './apiBase';

export function toProduct(item) {
  return {
    id: item.id,
    name: item.name || 'Артикул',
    brand: item.brand || 'Друга марка',
    categoryId: item.categoryId,
    category: item.categoryName || 'Без категория',
    price: Number(item.price) || 0,
    originalPrice: item.originalPrice == null ? null : Number(item.originalPrice),
    image: item.imageUrl || '/images/product-placeholder.svg',
    description: item.description || '',
    imageUrls: Array.isArray(item.imageUrls) ? item.imageUrls : [],
    stockBySize: item.stockBySize || {},
    sizes: Array.isArray(item.sizes) ? item.sizes : [],
  };
}

export async function fetchClothes(signal) {
  const response = await fetch(apiBase + '/clothes', { signal });
  if (!response.ok) throw new Error('API върна грешка ' + response.status);
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error('Непознат формат на каталога');
  return data.map(toProduct);
}
