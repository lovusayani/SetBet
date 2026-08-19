import type { ButtonHTMLAttributes, ReactNode } from 'react';

type AppButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; variant?: 'gold' | 'glass' | 'danger'; fullWidth?: boolean };

export function AppButton({ children, variant = 'gold', fullWidth = false, className = '', ...props }: AppButtonProps) {
  return <button className={`sb-button sb-button--${variant} ${fullWidth ? 'sb-button--full' : ''} ${className}`} {...props}>{children}</button>;
}
