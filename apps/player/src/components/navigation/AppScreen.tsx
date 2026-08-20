import { Page, f7 } from 'framework7-react';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { AppDrawer } from './AppDrawer';
import { AppHeader } from './AppHeader';
import { NavigationDock } from './NavigationDock';

type ActiveDock = 'home' | 'games' | 'wallet' | 'results' | 'profile';

export function AppScreen({ pageName, activeDock, children, contentClassName = '', showDock = true }: { pageName: string; activeDock?: ActiveDock; children: ReactNode; contentClassName?: string; showDock?: boolean }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const go = (path: string) => f7.views.main?.router.navigate(path);
  return <Page name={pageName} className="sb-app-screen"><main className={`sb-safe-content sb-screen-content sb-page-enter ${contentClassName}`}><AppHeader balanceLabel="3,200C" onMenu={() => setDrawerOpen(true)} onWallet={() => go('/wallet/')} onProfile={() => go('/profile/')} />{children}</main>{showDock && <NavigationDock active={activeDock} />}<AppDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} /></Page>;
}
