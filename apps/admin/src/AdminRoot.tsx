import { CladdProvider } from '@cladd-ui/react';
import { ADMIN_THEME_STORAGE_KEY } from '@setbet/shared-config';
import { useEffect, useState } from 'react';
import { AdminAuthProvider } from './auth/AdminAuthProvider';
import { App } from './App';

type ThemeMode = 'dark' | 'light';
function getInitialTheme(): ThemeMode { return localStorage.getItem(ADMIN_THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark'; }

export function AdminRoot() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  return <CladdProvider theme={theme} accentColor="amber" overlaysRoot="#root"><AdminAuthProvider><App theme={theme} onThemeChange={setTheme} /></AdminAuthProvider></CladdProvider>;
}
