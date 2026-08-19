import type { ReactNode } from 'react';
type StatusPillProps = { children: ReactNode; tone?: 'success' | 'danger' | 'gold' | 'muted' };
export function StatusPill({ children, tone = 'success' }: StatusPillProps) { return <span className={`sb-status sb-status--${tone}`}><i aria-hidden="true" />{children}</span>; }
