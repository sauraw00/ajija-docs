export const session = () => JSON.parse(localStorage.getItem('session') || 'null');

export async function api(path, { method = 'GET', body } = {}) {
  const isForm = body instanceof FormData;
  const res = await fetch(`/api${path}`, {
    method,
    headers: {
      ...(session() && { Authorization: `Bearer ${session().token}` }),
      ...(body && !isForm && { 'Content-Type': 'application/json' }),
    },
    body: isForm ? body : body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && session()) {
    localStorage.removeItem('session');
    location.assign('/');
  }
  if (!res.ok) throw new Error(data.message || 'Request failed. Try again.');
  return data;
}
