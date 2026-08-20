import { Bell, ChevronRight, LockKeyhole, MoonStar, Shield, SunMedium } from 'lucide-react';
import { useState } from 'react';
import { AppScreen } from '../components/navigation/AppScreen';
import { applyTheme, getInitialTheme, type ThemeMode } from '../utils/theme';
import './ProfileSettings.css';

function Toggle({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) { return <button className={`sb-setting-toggle ${on ? 'is-on' : ''}`} type="button" role="switch" aria-checked={on} aria-label={label} onClick={onChange}><i /></button>; }

export function SettingsPage() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme());
  const [options, setOptions] = useState({ push: true, email: true, promo: false, bio: true, twofa: false });
  const selectTheme = (mode: ThemeMode) => { applyTheme(mode); setTheme(mode); };
  const toggle = (key: keyof typeof options) => setOptions(current => ({ ...current, [key]: !current[key] }));
  return <AppScreen pageName="settings" activeDock="profile" contentClassName="sb-account-page sb-settings-page">
    <div><h1>Settings</h1><p className="sb-account-page__lead">Personalize how Aureum looks and works for you.</p></div>
    <section><h3>APPEARANCE</h3><div className="sb-theme-setting sb-glass"><span>Theme</span><div><button className={theme === 'dark' ? 'is-active' : ''} type="button" onClick={() => selectTheme('dark')}><MoonStar size={14} /> Dark</button><button className={theme === 'light' ? 'is-active' : ''} type="button" onClick={() => selectTheme('light')}><SunMedium size={14} /> Light</button></div></div></section>
    <section><h3>ACCOUNT</h3><div className="sb-settings-list sb-glass"><button type="button"><LockKeyhole size={18} /><span>Change Password</span><ChevronRight size={16} /></button><button type="button"><Shield size={18} /><span>Privacy &amp; Data</span><ChevronRight size={16} /></button></div></section>
    <section><h3>NOTIFICATIONS</h3><div className="sb-settings-list sb-glass">{([['push', 'Push Notifications'], ['email', 'Email Alerts'], ['promo', 'Promotions']] as const).map(([key, label]) => <div className="sb-settings-row" key={key}><Bell size={17} /><span>{label}</span><Toggle label={label} on={options[key]} onChange={() => toggle(key)} /></div>)}</div></section>
    <section><h3>SECURITY</h3><div className="sb-settings-list sb-glass"><div className="sb-settings-row"><Shield size={17} /><span>Biometric Login<small>{options.bio ? 'Enabled on this device' : 'Disabled'}</small></span><Toggle label="Biometric Login" on={options.bio} onChange={() => toggle('bio')} /></div><div className="sb-settings-row"><LockKeyhole size={17} /><span>Two-Factor Authentication<small>{options.twofa ? 'Enabled' : 'Not enabled'}</small></span><Toggle label="Two-Factor Authentication" on={options.twofa} onChange={() => toggle('twofa')} /></div></div></section>
  </AppScreen>;
}
