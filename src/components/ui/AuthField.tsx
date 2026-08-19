import type { InputHTMLAttributes, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

type AuthFieldProps = InputHTMLAttributes<HTMLInputElement> & { icon?: LucideIcon; error?: string; trailing?: ReactNode };

export function AuthField({ icon: Icon, error, trailing, className = '', ...inputProps }: AuthFieldProps) {
  return <div className="sb-auth-field-wrap"><div className={`sb-auth-field ${error ? 'is-invalid' : ''}`}><>{Icon && <Icon className="sb-auth-field__icon" size={18} strokeWidth={2} />}</><input className={className} aria-invalid={Boolean(error)} {...inputProps} />{trailing}</div>{error && <p className="sb-auth-field__error" role="alert">{error}</p>}</div>;
}
