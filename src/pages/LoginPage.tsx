import { Link, Page } from 'framework7-react';
import { Eye, EyeOff, LockKeyhole, UserRound } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { AppButton } from '../components/ui/AppButton';
import { AuthField } from '../components/ui/AuthField';
import { AuthLayout } from '../components/ui/AuthLayout';
import { zodResolver } from '../utils/zodResolver';
import '../styles/auth.css';

const loginSchema = z.object({ identifier: z.string().trim().min(1, 'Enter your phone, email, or username.'), password: z.string().min(1, 'Enter your password.') });
type LoginValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginValues>({ resolver: zodResolver(loginSchema), mode: 'onTouched' });
  const submit = async () => { await new Promise<void>((resolve) => setTimeout(resolve, 700)); setNotice('Details accepted. Authentication will be connected in a later phase.'); };

  return <Page name="login" className="sb-auth-page"><AuthLayout kind="login"><form className="sb-auth__form" onSubmit={handleSubmit(submit)} noValidate><h1 className="sb-auth__heading">Welcome back</h1><AuthField icon={UserRound} type="text" placeholder="Phone, email or username" autoComplete="username" aria-label="Phone, email or username" error={errors.identifier?.message} {...register('identifier')} /><AuthField icon={LockKeyhole} type={showPassword ? 'text' : 'password'} placeholder="Password" autoComplete="current-password" aria-label="Password" error={errors.password?.message} trailing={<button className="sb-auth-field__toggle" type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword((shown) => !shown)}>{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button>} {...register('password')} /><button className="sb-auth__forgot" type="button" onClick={() => setNotice('Password reset will be available when authentication is connected.')}>Forgot password?</button>{notice && <p className="sb-auth__notice" role="status">{notice}</p>}<AppButton className="sb-auth__submit" fullWidth disabled={isSubmitting}>{isSubmitting ? <span className="sb-auth__spinner" aria-label="Logging in" /> : 'Log In'}</AppButton></form><div className="sb-auth__footer">Don&apos;t have an account?<Link href="/registration/">Sign Up</Link></div></AuthLayout></Page>;
}
