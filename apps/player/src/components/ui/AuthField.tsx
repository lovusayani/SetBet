import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

type AuthFieldProps = InputHTMLAttributes<HTMLInputElement> & { icon?: LucideIcon; error?: string; trailing?: ReactNode };

export const AuthField = forwardRef<HTMLInputElement, AuthFieldProps>(function AuthField(
  { icon: Icon, error, trailing, className = '', ...inputProps },
  ref
) {
  return <div className="sb-auth-field-wrap"><div className={`sb-auth-field ${error ? 'is-invalid' : ''}`}><>{Icon && <Icon className="sb-auth-field__icon" size={18} strokeWidth={2} />}</><input ref={ref} className={className} aria-invalid={Boolean(error)} {...inputProps} />{trailing}</div>{error && <p className="sb-auth-field__error" role="alert">{error}</p>}</div>;
});
