export function stockFor(product, size) {
  return Math.max(0, Number(product.stockBySize?.[size]) || 0);
}

export function preferredSize(product, available) {
  if (product.sizes.includes('M') && available('M') > 0) return 'M';
  return product.sizes.find(size => available(size) > 0) || '';
}

export function productImages(product) {
  return [...new Set([product.image, ...(product.imageUrls || [])].filter(Boolean))];
}
