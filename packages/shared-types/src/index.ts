export type AppRole = 'player' | 'admin';
export type AdminRole = 'super_admin' | 'operations' | 'support' | 'viewer';
export type AdminPermission = 'dashboard:read' | 'users:read' | 'users:write' | 'results:read' | 'results:write' | 'games:manage' | 'transactions:read' | 'transactions:manage' | 'notifications:manage' | 'settings:manage' | 'admins:manage' | 'audit:read';
export interface AuthUser { id: string; username: string; email: string }
export interface AdminIdentity { id: string; email: string; displayName: string; role: AdminRole; permissions: AdminPermission[] }
export interface ApiErrorPayload { message: string; code?: string }
export interface PaginatedResponse<T> { items: T[]; page: number; pageSize: number; total: number }
