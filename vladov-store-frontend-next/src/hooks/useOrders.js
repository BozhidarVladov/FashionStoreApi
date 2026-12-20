import { useSavedList } from './useSavedList';

export function useOrders(storageKey) {
  const [orders, setOrders] = useSavedList(storageKey + '-orders');

  function recordOrder(cart, products) {
    const items = cart.map(item => {
      const product = products.find(product => product.id === item.id);
      return { name: product.name, price: product.price, size: item.size, quantity: item.quantity };
    });
    setOrders(previous => [{ date: new Date().toISOString(), items }, ...previous]);
  }

  return { orders, recordOrder };
}
