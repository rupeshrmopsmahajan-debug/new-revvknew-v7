export async function chatApi(path = '', body) {
  const res = await fetch(`/api/intercom${path}`, {
    method: body ? 'POST' : 'GET',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const result = await res.json();
  if (!result.success) throw new Error(result.message);
  return result;
}
