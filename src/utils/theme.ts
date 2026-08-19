export type ThemeMode = 'dark' | 'light';

export function applyTheme(mode: ThemeMode): void {
  document.documentElement.dataset.theme = mode;
  localStorage.setItem('setbet-theme', mode);
}

export function getInitialTheme(): ThemeMode {
  const saved = localStorage.getItem('setbet-theme');
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}
