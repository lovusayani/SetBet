import { CircleUserRound, House, Trophy, WalletCards } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
type DockItem = { label: string; icon: LucideIcon };
const items: DockItem[] = [{ label: 'Home', icon: House }, { label: 'Results', icon: Trophy }, { label: 'Wallet', icon: WalletCards }, { label: 'Profile', icon: CircleUserRound }];
export function NavigationDock() { return <nav className="sb-dock" aria-label="Primary navigation">{items.map(({ label, icon: Icon }, index) => <button className={index === 0 ? 'is-active' : ''} type="button" key={label}><Icon size={20} strokeWidth={index === 0 ? 2.5 : 2} /><span>{label}</span></button>)}</nav>; }
