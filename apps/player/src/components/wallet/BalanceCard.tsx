import { ChevronRight, WalletCards } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
export function BalanceCard() { return <GlassCard elevated className="sb-balance"><div><span className="sb-eyebrow">Available balance</span><strong>3,200 <em>Coins</em></strong><small>≈ $1,284.50 cash value</small></div><button type="button">Wallet <ChevronRight size={15} /></button><WalletCards className="sb-balance__icon" size={86} strokeWidth={1} /></GlassCard>; }
