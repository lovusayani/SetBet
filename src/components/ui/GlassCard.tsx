import type { HTMLAttributes, ReactNode } from 'react';

type GlassCardProps = HTMLAttributes<HTMLDivElement> & { children: ReactNode; elevated?: boolean };

export function GlassCard({ children, elevated = false, className = '', ...props }: GlassCardProps) {
  return <div className={`sb-card ${elevated ? 'sb-glass-strong' : 'sb-glass'} ${className}`} {...props}>{children}</div>;
}
