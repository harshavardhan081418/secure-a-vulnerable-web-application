// Tiny fetch wrapper. Mode toggles between /api/vuln and /api/secure.
const TOKEN_KEY = 'wsl_token';
const MODE_KEY = 'wsl_mode';

export const getMode = () => localStorage.getItem(MODE_KEY) || 'secure';
export const setMode = (m) => localStorage.setItem(MODE_KEY, m);
export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t) => t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY);

export async function api(path, opts = {}) {
  const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
  const t = getToken();
  if (t) headers.Authorization = `Bearer ${t}`;
  const res = await fetch(path, { ...opts, headers, body: opts.body ? JSON.stringify(opts.body) : undefined });
  const ct = res.headers.get('content-type') || '';
  const data = ct.includes('application/json') ? await res.json() : await res.text();
  if (!res.ok) throw new Error(data?.error || res.statusText);
  return data;
}

export const modePath = (sub) => `/api/${getMode() === 'vuln' ? 'vuln' : 'secure'}${sub}`;
