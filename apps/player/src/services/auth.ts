import { ApiClient } from '@setbet/api-client';
import type { AuthUser } from '@setbet/shared-types';

export type { AuthUser } from '@setbet/shared-types';

type AuthResponse = { user?: AuthUser; message?: string };

const api = new ApiClient({ defaultCredentials: 'include' });
const request = (path: string, payload?: unknown) => payload ? api.post<AuthResponse>(`/api/auth/${path}`, payload) : api.get<AuthResponse>(`/api/auth/${path}`);

export const register = (payload: { username: string; email: string; phone?: string; password: string }) => request('register', {
  username: payload.username,
  email: payload.email,
  phone: payload.phone ?? '',
  password: payload.password
});
export const login = (payload: { identifier: string; password: string }) => request('login', payload);
export const getCurrentUser = () => request('me');
