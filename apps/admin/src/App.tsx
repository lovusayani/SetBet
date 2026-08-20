import { Button, Surface } from '@cladd-ui/react';
import { ADMIN_THEME_STORAGE_KEY, APP_BRAND } from '@setbet/shared-config';
import type { AdminPermission } from '@setbet/shared-types';
import { Bell, ChevronLeft, CircleUserRound, ClipboardList, Gamepad2, LayoutDashboard, Menu, MoonStar, ScrollText, Settings, ShieldCheck, SunMedium, UsersRound, WalletCards, X } from 'lucide-react';
import { useEffect, useState, type ComponentType } from 'react';
import { ProtectedAdminRoute } from './auth/ProtectedAdminRoute';
import { useAdminAuth } from './auth/useAdminAuth';
import { DashboardPage } from './pages/DashboardPage';
import { AdminLogin } from './pages/AdminLogin';
import { ManagementPlaceholderPage } from './pages/ManagementPlaceholderPage';

type ThemeMode = 'dark' | 'light';
type NavItem = { path: string; label: string; icon: ComponentType<{ size?: number }>; permission: AdminPermission; description: string; entity: string };
const navItems: NavItem[] = [
  { path:'/', label:'Dashboard', icon:LayoutDashboard, permission:'dashboard:read', description:'Operational health and platform activity.', entity:'widget' },
  { path:'/users', label:'Users', icon:UsersRound, permission:'users:read', description:'Search, review, and manage player accounts.', entity:'user' },
  { path:'/results', label:'Results Management', icon:ClipboardList, permission:'results:read', description:'Prepare, verify, and publish game results.', entity:'result' },
  { path:'/games', label:'Games', icon:Gamepad2, permission:'games:manage', description:'Control game availability and configuration.', entity:'game' },
  { path:'/transactions', label:'Wallet / Transactions', icon:WalletCards, permission:'transactions:read', description:'Review wallet activity and transaction states.', entity:'transaction' },
  { path:'/notifications', label:'Notifications', icon:Bell, permission:'notifications:manage', description:'Prepare operational and player communications.', entity:'notification' },
  { path:'/settings', label:'Settings', icon:Settings, permission:'settings:manage', description:'Manage non-sensitive platform configuration.', entity:'setting' },
  { path:'/admin-users', label:'Admin Users', icon:ShieldCheck, permission:'admins:manage', description:'Manage admin identities, roles, and permissions.', entity:'admin' },
  { path:'/audit-logs', label:'Audit Logs', icon:ScrollText, permission:'audit:read', description:'Inspect security and administrative activity.', entity:'audit event' }
];

function normalizePath() { return window.location.pathname.replace(/\/$/, '') || '/'; }

export function App({ theme, onThemeChange }: { theme: ThemeMode; onThemeChange: (theme: ThemeMode) => void }) {
  const [path, setPath] = useState(normalizePath);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCompact, setSidebarCompact] = useState(false);
  const { identity, signOut } = useAdminAuth();
  useEffect(() => { const onPopState = () => setPath(normalizePath()); window.addEventListener('popstate', onPopState); return () => window.removeEventListener('popstate', onPopState); }, []);
  const navigate = (nextPath: string) => { window.history.pushState({}, '', nextPath); setPath(nextPath); setSidebarOpen(false); };
  const current = navItems.find(item => item.path === path) ?? navItems[0];
  if (!identity) return <AdminLogin />;
  return <div className={`admin-shell ${sidebarCompact ? 'is-compact' : ''}`}><button className={`admin-sidebar-backdrop ${sidebarOpen ? 'is-open' : ''}`} type="button" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} /><aside className={`admin-sidebar ${sidebarOpen ? 'is-open' : ''}`}><div className="admin-brand"><i>A</i><span><strong>{APP_BRAND}</strong><small>ADMIN CONSOLE</small></span><button type="button" aria-label="Close navigation" onClick={() => setSidebarOpen(false)}><X size={18} /></button></div><nav>{navItems.map(({ path:href, label, icon:Icon }) => <button className={path === href ? 'is-active' : ''} type="button" onClick={() => navigate(href)} key={href}><Icon size={18} /><span>{label}</span></button>)}</nav><div className="admin-sidebar__footer"><CircleUserRound size={20} /><span><strong>{identity?.displayName}</strong><small>{identity?.role.replace('_',' ')}</small></span><button type="button" onClick={signOut}>Sign out</button></div></aside><section className="admin-workspace"><header className="admin-topbar"><button className="admin-mobile-menu" type="button" aria-label="Open navigation" onClick={() => setSidebarOpen(true)}><Menu size={19} /></button><button className="admin-collapse" type="button" aria-label="Toggle compact sidebar" onClick={() => setSidebarCompact(value => !value)}><ChevronLeft size={18} /></button><div className="admin-topbar__context"><span>Workspace</span><strong>{current.label}</strong></div><div className="admin-topbar__actions"><Button square size="sm" aria-label="Notifications"><Bell size={16} /></Button><Button square size="sm" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} onClick={() => { const next = theme === 'dark' ? 'light' : 'dark'; localStorage.setItem(ADMIN_THEME_STORAGE_KEY,next); onThemeChange(next); }}>{theme === 'dark' ? <SunMedium size={16} /> : <MoonStar size={16} />}</Button><Surface level={2} outline className="admin-admin-chip"><CircleUserRound size={17} /><span>{identity?.displayName}</span></Surface></div></header><main className="admin-content"><ProtectedAdminRoute permission={current.permission}>{current.path === '/' ? <DashboardPage /> : <ManagementPlaceholderPage title={current.label} description={current.description} entity={current.entity} />}</ProtectedAdminRoute></main></section></div>;
}
