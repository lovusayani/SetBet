import { createContext } from 'react';
import type { AdminIdentity, AdminPermission } from '@setbet/shared-types';

export type AdminAuthContextValue = {
  status: 'authenticated' | 'unauthenticated';
  identity: AdminIdentity | null;
  enterSecurePreview: () => void;
  signOut: () => void;
  hasPermission: (permission: AdminPermission) => boolean;
};

export const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);
