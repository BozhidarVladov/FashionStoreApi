import { apiBase } from './apiBase';

async function request(path, options) {
  const response = await fetch(apiBase + path, options);
  if (!response.ok) {
    if (response.status === 401 || response.status === 403) throw new Error('Нямаш достъп. Влез отново с администраторски профил.');
    throw new Error('Промяната не е приета. Провери данните и опитай отново.');
  }
  return response.status === 204 ? null : response.json();
}

export async function adminLogin(email, password) {
  const result = await request('/auth/login', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return result.token;
}

export function saveProduct(product, token) {
  return request('/clothes' + (product.id ? '/' + product.id : ''), {
    method: product.id ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
    body: JSON.stringify(product),
  });
}

export function removeProduct(id, token) {
  return request('/clothes/' + id, { method: 'DELETE', headers: { Authorization: 'Bearer ' + token } });
}
