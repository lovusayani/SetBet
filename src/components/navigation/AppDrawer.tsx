import { f7 } from 'framework7-react';
import { ChevronDown, Flame, Gift, House, LifeBuoy, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

type DrawerGroup = { key: string; title: string; icon: typeof Sparkles; items: { label: string; href?: string }[] };

const groups: DrawerGroup[] = [
  { key: 'matka', title: 'Satta Matka Play Online', icon: Sparkles, items: ['Single', 'Jodi', 'Single Patti', 'Double Patti', 'Triple Patti', 'Half Sangam', 'Full Sangam', 'Jodi Chart List', 'Panel Chart List', 'How To Play', 'Satta Matka Guessing Forum', 'Satta Matka Tips & Tricks'].map(label => ({ label })) },
  { key: 'delhi', title: 'Delhi Satta King', icon: Sparkles, items: ['Play Game', 'Jodi Charts', 'How To Play', 'Delhi Satta Guessing Forum'].map(label => ({ label })) },
  { key: 'kolkata', title: 'Kolkata FF Fatafat', icon: Flame, items: [
    { label: 'Live Results', href: '/kolkata-ff/' },
    { label: 'Single', href: '/kolkata-ff/single/' },
    { label: 'Patti', href: '/kolkata-ff/patti/' },
    { label: 'KolkataFF Chart', href: '/kolkata-ff/chart/' },
    { label: 'History', href: '/kolkata-ff/history/' },
    { label: 'How To Play', href: '/kolkata-ff/how-to-play/' }
  ] }
];

export function AppDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ matka: false, delhi: false, kolkata: false });

  useEffect(() => {
    document.body.classList.toggle('sb-drawer-open', open);
    return () => document.body.classList.remove('sb-drawer-open');
  }, [open]);

  const go = (href: string) => { onClose(); f7.views.main?.router.navigate(href); };

  return <div className={`sb-drawer-layer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
    <button className="sb-drawer-backdrop" type="button" aria-label="Close menu" onClick={onClose} />
    <aside className="sb-drawer" aria-label="Application menu">
      <div className="sb-drawer__brand"><i>A</i><strong>AUREUM</strong></div>
      <nav className="sb-drawer__quick" aria-label="Quick menu">
        <button type="button" onClick={() => go('/')}><House size={18} /> Home</button>
        <button type="button"><Gift size={18} /> Daily Rewards</button>
      </nav>
      <div className="sb-drawer__groups">
        {groups.map(({ key, title, icon: Icon, items }, groupIndex) => <section className={expanded[key] ? 'is-expanded' : ''} style={{ '--sb-drawer-index': groupIndex } as React.CSSProperties} key={key}>
          <button className="sb-drawer__group-button" type="button" aria-expanded={expanded[key]} onClick={() => setExpanded(current => ({ ...current, [key]: !current[key] }))}><Icon size={17} /><span>{title}</span><ChevronDown className="sb-drawer__chevron" size={17} /></button>
          <div className="sb-drawer__submenu"><div>{items.map((item, itemIndex) => <button type="button" style={{ '--sb-item-index': itemIndex } as React.CSSProperties} onClick={() => item.href && go(item.href)} key={`${key}-${item.label}`}>{item.label}</button>)}</div></div>
        </section>)}
      </div>
      <button className="sb-drawer__support" type="button"><LifeBuoy size={17} /><span>Need help?<small>Contact support</small></span></button>
    </aside>
  </div>;
}
