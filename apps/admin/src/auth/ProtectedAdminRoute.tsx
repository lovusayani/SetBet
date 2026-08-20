import type { AdminPermission } from '@setbet/shared-types';
import type { ReactNode } from 'react';
import { ShieldAlert } from 'lucide-react';
import { useAdminAuth } from './useAdminAuth';
import { AdminLogin } from '../pages/AdminLogin';

export function ProtectedAdminRoute({ permission, children }: { permission: AdminPermission; children: ReactNode }) {
  const { status, hasPermission } = useAdminAuth();
  if (status !== 'authenticated') return <AdminLogin />;
  if (!hasPermission(permission)) return <main className="admin-denied"><ShieldAlert size={34} /><h1>Permission required</h1><p>Your admin role does not grant access to this workspace.</p></main>;
  return children;
}
