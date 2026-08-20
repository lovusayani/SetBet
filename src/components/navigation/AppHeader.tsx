import { Menu, UserRound, WalletCards } from 'lucide-react';
import { BrandMark } from '../ui/BrandMark';
import { IconButton } from '../ui/IconButton';

type AppHeaderProps = { balanceLabel?: string; onMenu?: () => void; onProfile?: () => void; onWallet?: () => void };
export function AppHeader({ balanceLabel = '3,200 Coins', onMenu, onProfile, onWallet }: AppHeaderProps) {
  return <header className="sb-header"><IconButton icon={Menu} label="Open menu" onClick={onMenu} /><BrandMark /><div className="sb-header__actions"><button className="sb-wallet-chip" type="button" onClick={onWallet}><WalletCards size={15} />{balanceLabel}</button><IconButton icon={UserRound} label="Open profile" shape="round" onClick={onProfile} /></div></header>;
}
