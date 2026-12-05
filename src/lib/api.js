async function request(path, options = {}) {
  const response = await fetch(`/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.error || 'ارتباط با سرور برقرار نشد؛ کمی بعد دوباره تلاش کنید.')
  }
  return data
}

export const api = {
  products: (params = {}) => {
    const query = new URLSearchParams(
      Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== ''),
    ).toString()
    return request(`/products${query ? `?${query}` : ''}`)
  },
  product: (slug) => request(`/products/${encodeURIComponent(slug)}`),
  categories: () => request('/categories'),
  createOrder: (payload) => request('/orders', { method: 'POST', body: JSON.stringify(payload) }),
  order: (id) => request(`/orders/${encodeURIComponent(id)}`),
  customOrder: (payload) => request('/custom-orders', { method: 'POST', body: JSON.stringify(payload) }),
  contact: (payload) => request('/contact', { method: 'POST', body: JSON.stringify(payload) }),
  newsletter: (email) => request('/newsletter', { method: 'POST', body: JSON.stringify({ email }) }),
}
