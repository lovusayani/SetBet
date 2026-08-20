import { Link } from 'framework7-react';
import { ChevronRight, CircleUserRound, Info, LogOut, Settings, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AppScreen } from '../components/navigation/AppScreen';
import { getCurrentUser } from '../services/auth';
import './ProfileSettings.css';

export function ProfilePage() {
  const [name, setName] = useState('Player');
  useEffect(() => { getCurrentUser().then(({ user }) => user && setName(user.username)).catch(() => undefined); }, []);
  const initials = name.slice(0, 2).toUpperCase();
  return <AppScreen pageName="profile" activeDock="profile" contentClassName="sb-account-page">
    <h1>Profile</h1>
    <section className="sb-profile-card sb-glass"><div className="sb-profile-card__avatar">{initials}</div><h2>{name}</h2><p>ID #AUR-7734-KX</p><span>Gold Tier Member</span></section>
    <section className="sb-profile-stats">{[['128', 'Games Played'], ['54%', 'Win Rate'], ['₹2,340', 'Total Won'], ['Jan 2025', 'Member Since']].map(([value, label]) => <article className="sb-glass" key={label}><strong>{value}</strong><span>{label}</span></article>)}</section>
    <section><h3>ACCOUNT</h3><div className="sb-settings-list sb-glass"><button type="button"><CircleUserRound size={18} /><span>Edit Profile</span><ChevronRight size={16} /></button><button type="button"><Info size={18} /><span>Account Information</span><ChevronRight size={16} /></button><button type="button"><ShieldCheck size={18} /><span>Verification<small>Verified</small></span><ChevronRight size={16} /></button><Link href="/settings/"><Settings size={18} /><span>Settings<small>Theme, privacy and security</small></span><ChevronRight size={16} /></Link></div></section>
    <button className="sb-profile-logout" type="button"><LogOut size={17} /> Log Out</button>
  </AppScreen>;
}
