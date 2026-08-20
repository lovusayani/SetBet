export type AuthUser = { id: string; username: string; email: string };

type AuthResponse = { user?: AuthUser; message?: string };

async function request(path: string, payload?: unknown): Promise<AuthResponse> {
  const response = await fetch(`/api/auth/${path}`, { method: payload ? 'POST' : 'GET', credentials: 'include', headers: payload ? { 'Content-Type': 'application/json' } : undefined, body: payload ? JSON.stringify(payload) : undefined });
  const result = await response.json() as AuthResponse;
  if (!response.ok) throw new Error(result.message ?? 'Authentication request failed.');
  return result;
}

export const register = (payload: { username: string; email: string; phone?: string; password: string }) => request('register', {
  username: payload.username,
  email: payload.email,
  phone: payload.phone ?? '',
  password: payload.password
});
export const login = (payload: { identifier: string; password: string }) => request('login', payload);
export const getCurrentUser = () => request('me');
