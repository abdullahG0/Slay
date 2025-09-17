export const API_BASE = process.env.NEXT_PUBLIC_API_URL!;

// If your backend uses cookie sessions, keep credentials: "include".
// If it returns a JWT token in JSON and you store it yourself, you can remove credentials.
export async function postJSON<T>(path: string, body: unknown, init?: RequestInit) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
    credentials: "include",
    body: JSON.stringify(body),
    ...init,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as any)?.message || `HTTP ${res.status}`);
  return data as T;
}

export async function getJSON<T>(path: string, init?: RequestInit) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "GET",
    credentials: "include",
    ...init,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as any)?.message || `HTTP ${res.status}`);
  return data as T;
}
