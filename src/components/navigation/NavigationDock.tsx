import { Link } from 'framework7-react';
import { CircleUserRound, Gamepad2, House, Trophy, WalletCards } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
type DockItem = { label: string; icon: LucideIcon; href: string };
type NavigationDockProps = { active?: 'home' | 'games' | 'wallet' | 'results' | 'profile' };
const items: DockItem[] = [
  { label: 'Home', icon: House, href: '/' },
  { label: 'Games', icon: Gamepad2, href: '/games/' },
  { label: 'Wallet', icon: WalletCards, href: '/wallet/' },
  { label: 'Results', icon: Trophy, href: '/results/' },
  { label: 'Profile', icon: CircleUserRound, href: '/profile/' }
];
export function NavigationDock({ active = 'home' }: NavigationDockProps) { return <nav className="sb-dock" aria-label="Primary navigation">{items.map(({ label, icon: Icon, href }) => { const selected = label.toLowerCase() === active; return <Link className={selected ? 'is-active' : ''} href={href} key={label}><Icon size={20} strokeWidth={selected ? 2.5 : 2} /><span>{label}</span></Link>; })}</nav>; }
