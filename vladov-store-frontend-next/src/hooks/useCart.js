import { useSavedList } from './useSavedList';
import { stockFor } from '../productOptions';

export function useCart(products, storageKey) {
  const [cart, setCart] = useSavedList(storageKey + '-cart', items => items.filter(item => {
    const product = products.find(product => product.id === item.id);
    return product && product.sizes.includes(item.size) && item.quantity > 0;
  }));

  function available(product, size) {
    const inCart = cart.find(item => item.id === product.id && item.size === size)?.quantity || 0;
    return Math.max(0, stockFor(product, size) - inCart);
  }

  function addToCart(product, size, quantity = 1) {
    if (!size || quantity < 1 || quantity > available(product, size)) return false;
    setCart(previous => {
      const match = previous.find(item => item.id === product.id && item.size === size);
      return match
        ? previous.map(item => item === match ? { ...item, quantity: item.quantity + quantity } : item)
        : [...previous, { id: product.id, size, quantity }];
    });
    return true;
  }

  function changeQuantity(id, size, delta) {
    const product = products.find(product => product.id === id);
    if (!product) return;
    setCart(previous => previous
      .map(item => item.id === id && item.size === size
        ? { ...item, quantity: Math.min(item.quantity + delta, stockFor(product, size)) } : item)
      .filter(item => item.quantity > 0));
  }

  function clearCart() { setCart([]); }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) =>
    sum + (products.find(product => product.id === item.id)?.price || 0) * item.quantity, 0);
  const cartValid = cart.length > 0 && cart.every(item => {
    const product = products.find(product => product.id === item.id);
    return product && item.quantity <= stockFor(product, item.size);
  });

  return { cart, cartCount, cartTotal, cartValid, available, addToCart, changeQuantity, clearCart };
}
