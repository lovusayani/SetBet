import { ADMIN_SESSION_STORAGE_KEY } from '@setbet/shared-config';
import type { AdminIdentity, AdminPermission } from '@setbet/shared-types';
import { useMemo, useState, type ReactNode } from 'react';
import { AdminAuthContext } from './admin-auth-context';

const previewIdentity: AdminIdentity = {
  id: 'admin-preview',
  email: 'admin@aureum.local',
  displayName: 'Admin Preview',
  role: 'super_admin',
  permissions: ['dashboard:read', 'users:read', 'users:write', 'results:read', 'results:write', 'games:manage', 'transactions:read', 'transactions:manage', 'notifications:manage', 'settings:manage', 'admins:manage', 'audit:read']
};

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [identity, setIdentity] = useState<AdminIdentity | null>(() => sessionStorage.getItem(ADMIN_SESSION_STORAGE_KEY) ? previewIdentity : null);
  const value = useMemo(() => ({
    status: identity ? 'authenticated' as const : 'unauthenticated' as const,
    identity,
    enterSecurePreview: () => { sessionStorage.setItem(ADMIN_SESSION_STORAGE_KEY, 'preview'); setIdentity(previewIdentity); },
    signOut: () => { sessionStorage.removeItem(ADMIN_SESSION_STORAGE_KEY); setIdentity(null); },
    hasPermission: (permission: AdminPermission) => Boolean(identity?.permissions.includes(permission))
  }), [identity]);
  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}
