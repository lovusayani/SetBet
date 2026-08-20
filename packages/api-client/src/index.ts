import type { ApiErrorPayload } from '@setbet/shared-types';

export type ApiClientOptions = { baseUrl?: string; defaultCredentials?: RequestCredentials };

export class ApiClient {
  constructor(private readonly options: ApiClientOptions = {}) {}

  async request<TResponse>(path: string, init: RequestInit = {}): Promise<TResponse> {
    const response = await fetch(`${this.options.baseUrl ?? ''}${path}`, {
      credentials: this.options.defaultCredentials ?? 'include',
      ...init,
      headers: init.body ? { 'Content-Type': 'application/json', ...init.headers } : init.headers
    });
    const payload = await response.json() as TResponse | ApiErrorPayload;
    if (!response.ok) throw new Error((payload as ApiErrorPayload).message ?? 'Request failed.');
    return payload as TResponse;
  }

  get<TResponse>(path: string) { return this.request<TResponse>(path); }
  post<TResponse>(path: string, body: unknown) { return this.request<TResponse>(path, { method: 'POST', body: JSON.stringify(body) }); }
}
