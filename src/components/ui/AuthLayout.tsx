import type { ReactNode } from 'react';
import { BrandMark } from './BrandMark';

type AuthLayoutProps = { children: ReactNode; kind: 'login' | 'registration' };
export function AuthLayout({ children, kind }: AuthLayoutProps) {
  return <main className={`sb-auth sb-auth--${kind}`}>{kind === 'login' && <div className="sb-auth__brand"><div className="sb-auth__brand-mark"><span /></div><BrandMark /><p>PREMIUM PLAY</p></div>}{children}</main>;
}
