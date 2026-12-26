const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`API ${res.status}: ${text}`);
  }
  return res.json();
}

export function createAppointment(data) {
  return request('/api/appointments', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function sendContactMessage(data) {
  return request('/api/contact', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function createOrder(data) {
  return request('/api/orders', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function getProducts() {
  return request('/api/products');
}

export function getBlogPosts() {
  return request('/api/blog-posts');
}

export { API_BASE };
