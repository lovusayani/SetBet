import { f7, Link, Page } from 'framework7-react';
import { Check, ChevronLeft, Eye, EyeOff, LockKeyhole, Mail, Phone, UserRound } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { AppButton } from '../components/ui/AppButton';
import { AuthField } from '../components/ui/AuthField';
import { AuthLayout } from '../components/ui/AuthLayout';
import { zodResolver } from '../utils/zodResolver';
import { register as registerUser } from '../services/auth';
import { registrationFormSchema, type RegistrationValues } from '../validation/auth';
import '../styles/auth.css';

export function RegistrationPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState('');
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<RegistrationValues>({ defaultValues: { username: '', email: '', phone: '', password: '', terms: false }, resolver: zodResolver(registrationFormSchema), mode: 'onTouched' });
  const password = watch('password');
  const requirements = [{ label: 'At least 6 characters', met: password.length >= 6 }];
  const submit = async (values: RegistrationValues) => { setNotice(''); try { await registerUser(values); f7.views.main.router.navigate('/login/', { clearPreviousHistory: true }); } catch (error) { setNotice(error instanceof Error ? error.message : 'Unable to create your account.'); } };

  return <Page name="registration" className="sb-auth-page"><AuthLayout kind="registration"><Link className="sb-auth__back sb-icon-button sb-icon-button--square" href="/login/" aria-label="Back to login"><ChevronLeft size={19} strokeWidth={2} /></Link><div><h1 className="sb-auth__heading">Create account</h1><p className="sb-auth__subheading">Join Aureum and start playing</p></div><form className="sb-auth__form" onSubmit={handleSubmit(submit)} noValidate><AuthField icon={UserRound} placeholder="Username" autoComplete="username" aria-label="Username" error={errors.username?.message} {...register('username')} /><AuthField icon={Mail} type="email" placeholder="Email address" autoComplete="email" aria-label="Email address" error={errors.email?.message} {...register('email')} /><AuthField icon={Phone} type="tel" placeholder="Phone number (optional)" autoComplete="tel" aria-label="Phone number (optional)" error={errors.phone?.message} {...register('phone')} /><AuthField icon={LockKeyhole} type={showPassword ? 'text' : 'password'} placeholder="Password" autoComplete="new-password" aria-label="Password" error={errors.password?.message} trailing={<button className="sb-auth-field__toggle" type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword((shown) => !shown)}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>} {...register('password')} /><div className="sb-auth__requirements">{requirements.map((requirement) => <span className={`sb-auth__requirement ${requirement.met ? 'is-met' : ''}`} key={requirement.label}><Check size={13} strokeWidth={3} />{requirement.label}</span>)}</div><label className={`sb-auth__terms ${errors.terms ? 'is-invalid' : ''}`}><input type="checkbox" {...register('terms')} /><span className="sb-auth__check"><Check size={13} strokeWidth={3} /></span><span>I agree to the Terms of Service and Privacy Policy</span></label>{errors.terms && <p className="sb-auth__terms-error" role="alert">{errors.terms.message}</p>}{notice && <p className="sb-auth__notice" role="status">{notice}</p>}<AppButton type="submit" className="sb-auth__submit" fullWidth disabled={isSubmitting}>{isSubmitting ? <span className="sb-auth__spinner" aria-label="Creating account" /> : 'Create Account'}</AppButton></form><div className="sb-auth__footer">Already have an account?<Link href="/login/">Log In</Link></div></AuthLayout></Page>;
}
