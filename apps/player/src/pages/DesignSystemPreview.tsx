import { Page } from 'framework7-react';
import { BarChart3, CircleDollarSign, Crown, History, Plus, Trophy } from 'lucide-react';
import { useState } from 'react';
import { AppHeader } from '../components/navigation/AppHeader';
import { NavigationDock } from '../components/navigation/NavigationDock';
import { AppButton } from '../components/ui/AppButton';
import { GlassCard } from '../components/ui/GlassCard';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { StatusPill } from '../components/ui/StatusPill';
import { GameMenuTile } from '../components/game/GameMenuTile';
import { BalanceCard } from '../components/wallet/BalanceCard';
import { ThemeToggle } from '../components/profile/ThemeToggle';
import { applyTheme, getInitialTheme, type ThemeMode } from '../utils/theme';
import './DesignSystemPreview.css';

export function DesignSystemPreview() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme());
  const [segment, setSegment] = useState('today');
  const selectTheme = (nextTheme: ThemeMode) => { applyTheme(nextTheme); setTheme(nextTheme); };

  return <Page name="design-system"><main className="sb-safe-content sb-preview">
    <AppHeader />
    <section className="sb-preview__intro"><span className="sb-preview__kicker">FOUNDATION / 01</span><h1>Aureum UI system</h1><p>Approved visual primitives translated into reusable, theme-aware Framework7 React components.</p></section>
    <ThemeToggle value={theme} onChange={selectTheme} />
    <section className="sb-preview__section"><h2>Balance</h2><BalanceCard /></section>
    <section className="sb-preview__section"><h2>Actions</h2><div className="sb-preview__actions"><AppButton><Plus size={17} />Deposit</AppButton><AppButton variant="glass">View wallet</AppButton><AppButton variant="danger">Log out</AppButton></div></section>
    <section className="sb-preview__section"><h2>Game menu</h2><div className="sb-preview__tiles"><GameMenuTile label="FF Results" icon={Trophy} active /><GameMenuTile label="Single Digit" icon={CircleDollarSign} /><GameMenuTile label="Patti" icon={Crown} /><GameMenuTile label="FF History" icon={History} /></div></section>
    <section className="sb-preview__section"><h2>Controls</h2><GlassCard><SegmentedControl value={segment} onChange={setSegment} segments={[{ value: 'today', label: 'Today' }, { value: 'week', label: 'This week' }, { value: 'all', label: 'All time' }]} /><div className="sb-preview__status"><StatusPill>Completed</StatusPill><StatusPill tone="gold">Today</StatusPill><StatusPill tone="danger">Live</StatusPill><StatusPill tone="muted">Pending</StatusPill></div></GlassCard></section>
    <section className="sb-preview__section"><h2>Glass surfaces</h2><div className="sb-preview__surfaces"><GlassCard><BarChart3 size={21} /><strong>Standard surface</strong><span>20 px blur, quiet border, adaptable depth.</span></GlassCard><GlassCard elevated><Crown size={21} /><strong>Elevated surface</strong><span>Stronger edge and gradient for key content.</span></GlassCard></div></section>
  </main><NavigationDock /></Page>;
}
