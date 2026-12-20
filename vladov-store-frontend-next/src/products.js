// Пробни данни при недостъпен API.
export const products = [
  { id: 1, name: 'Nike Air Jordan Hoodie', brand: 'Nike', category: 'Суитшърти', price: 89.90, originalPrice: 119.90, image: '/images/product-jordan.jpg', sizes: ['S', 'M', 'L', 'XL'], stockBySize: { S: 5, M: 8, L: 6, XL: 3 } },
  { id: 2, name: 'Nike Swoosh Hoodie', brand: 'Nike', category: 'Суитшърти', price: 69.90, originalPrice: 89.90, image: '/images/product-swoosh.png', imageUrls: ['/images/product-swoosh-view-2.jpg', '/images/product-swoosh-view-3.jpg', '/images/product-swoosh-view-4.jpg'], sizes: ['S', 'M', 'L', 'XL'], stockBySize: { S: 5, M: 8, L: 6, XL: 3 } },
  { id: 3, name: 'Nike Air Hoodie', brand: 'Nike', category: 'Суитшърти', price: 74.90, originalPrice: 99.90, image: '/images/product-air.png', imageUrls: ['/images/product-air-view-2.jpg', '/images/product-air-view-3.jpg', '/images/product-air-view-4.jpg'], sizes: ['S', 'M', 'L', 'XL'], stockBySize: { S: 5, M: 8, L: 6, XL: 3 } },
  { id: 4, name: 'Hugo Hoodie', brand: 'HUGO', category: 'Суитшърти', price: 89.90, originalPrice: 129.90, image: '/images/product-hugo.jpg', sizes: ['S', 'M', 'L', 'XL'], stockBySize: { S: 5, M: 8, L: 6, XL: 3 } },
  { id: 5, name: 'TNF Nuptse Jacket', brand: 'The North Face', category: 'Якета', price: 189.90, originalPrice: 249.90, image: '/images/product-nuptse.jpg', sizes: ['S', 'M', 'L', 'XL'], stockBySize: { S: 5, M: 8, L: 6, XL: 3 } },
  { id: 6, name: 'Nike Jacket', brand: 'Nike', category: 'Якета', price: 99.90, originalPrice: 129.90, image: '/images/product-jacket.png', imageUrls: ['/images/product-jacket-view-2.jpg', '/images/product-jacket-view-3.jpg', '/images/product-jacket-view-4.jpg'], sizes: ['S', 'M', 'L', 'XL'], stockBySize: { S: 5, M: 8, L: 6, XL: 3 } },
];
export const categories = ['Всички', ...new Set(products.map(product => product.category))];
export const brands = [...new Set(products.map(product => product.brand))];
