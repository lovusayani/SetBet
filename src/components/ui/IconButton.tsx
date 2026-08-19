import type { ButtonHTMLAttributes } from 'react';
import type { LucideIcon } from 'lucide-react';

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { icon: LucideIcon; label: string; shape?: 'square' | 'round' };

export function IconButton({ icon: Icon, label, shape = 'square', className = '', ...props }: IconButtonProps) {
  return <button className={`sb-icon-button sb-icon-button--${shape} ${className}`} aria-label={label} {...props}><Icon size={19} strokeWidth={2} /></button>;
}
