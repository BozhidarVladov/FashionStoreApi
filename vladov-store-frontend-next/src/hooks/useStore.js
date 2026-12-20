import { useSavedList } from './useSavedList';
import { useCatalogFilters } from './useCatalogFilters';
import { useCart } from './useCart';
import { useOrders } from './useOrders';

export function useStore(products, scope) {
  const storageKey = 'vladov-' + scope;
  const [favorites, setFavorites] = useSavedList(storageKey + '-favorites');
  const filters = useCatalogFilters(products, favorites);
  const cart = useCart(products, storageKey);
  const orderHistory = useOrders(storageKey);

  function toggleFavorite(id) {
    setFavorites(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id]);
  }

  function recordOrder() {
    orderHistory.recordOrder(cart.cart, products);
    cart.clearCart();
  }

  return { ...filters, ...cart, favorites, toggleFavorite, orders: orderHistory.orders, recordOrder };
}
