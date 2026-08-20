import { Button, Surface } from '@cladd-ui/react';
import { LockKeyhole, ShieldCheck } from 'lucide-react';
import { useAdminAuth } from '../auth/useAdminAuth';

export function AdminLogin() {
  const { enterSecurePreview } = useAdminAuth();
  return <main className="admin-login"><Surface level={2} outline variant="gradient" className="admin-login__panel"><div className="admin-login__mark"><ShieldCheck size={24} /></div><span className="admin-login__eyebrow">AUREUM OPERATIONS</span><h1>Admin access</h1><p>Player sessions never grant access here. Production authentication will use a separate admin-only server endpoint with roles and permissions.</p><div className="admin-login__notice"><LockKeyhole size={17} /><span>Business authentication is intentionally not implemented in this foundation phase.</span></div><Button color="brand" size="lg" variant="gradient-fill" onClick={enterSecurePreview}>Enter secure UI preview</Button></Surface></main>;
}
