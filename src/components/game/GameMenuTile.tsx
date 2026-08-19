import type { LucideIcon } from 'lucide-react';
type GameMenuTileProps = { label: string; icon: LucideIcon; active?: boolean };
export function GameMenuTile({ label, icon: Icon, active = false }: GameMenuTileProps) { return <button className={`sb-menu-tile ${active ? 'is-active' : ''}`} type="button"><Icon size={24} strokeWidth={1.8} /><span>{label}</span></button>; }
