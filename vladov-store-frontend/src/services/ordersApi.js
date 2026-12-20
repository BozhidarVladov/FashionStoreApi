import { apiBase } from './apiBase';

export async function createOrder(details, cart) {
  let response;
  try {
    response = await fetch(apiBase + '/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...details,
        paymentMethod: 'Наложен платеж',
        items: cart.map(item => ({
          clothingItemId: item.id,
          size: item.size,
          quantity: item.quantity,
        })),
      }),
    });
  } catch {
    throw new Error('Няма връзка с магазина. Опитай отново.');
  }
  if (!response.ok) throw new Error('Поръчката не е приета. Провери данните и наличните артикули.');
}
