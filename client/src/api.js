const API_URL = import.meta.env.VITE_API_URL;

// small wrapper around fetch (async/await) used by every page
export async function request(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token');

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    // expired or invalid token -> send the admin back to login
    if (res.status === 401 && token) {
      localStorage.removeItem('token');
      localStorage.removeItem('admin');
      window.location.href = '/admin/login';
    }
    throw new Error(data.message || 'Something went wrong');
  }
  return data;
}
