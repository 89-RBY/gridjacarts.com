'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Logo from '@/components/Logo';
import { Lock, Mail, AlertCircle } from 'lucide-react';
import { Eyebrow } from '@/components/home-v2/ui';

export const dynamic = 'force-dynamic';

export default function LoginPage({ params: { locale } }: { params: { locale: string } }) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }

      // Redirect based on role
      if (data.user.role === 'admin') {
        router.push(`/${locale}/admin`);
      } else {
        router.push(`/${locale}/partner`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const labels = {
    ro: {
      title: 'Autentificare',
      email: 'Email',
      password: 'Parolă',
      submit: 'Conectare',
      loading: 'Se conectează...',
    },
    en: {
      title: 'Login',
      email: 'Email',
      password: 'Password',
      submit: 'Sign In',
      loading: 'Signing in...',
    },
    it: {
      title: 'Accesso',
      email: 'Email',
      password: 'Password',
      submit: 'Accedi',
      loading: 'Accesso in corso...',
    },
  };

  const t = labels[locale as keyof typeof labels] || labels.en;

  return (
    <div className="relative -mt-20 flex min-h-screen items-center justify-center overflow-hidden px-4 pb-16 pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="v2-aurora absolute -left-[10%] top-[5%] h-[60%] w-[55%] rounded-full bg-tech-accent/[0.12]" />
        <div className="v2-aurora absolute -right-[10%] bottom-0 h-[60%] w-[50%] rounded-full bg-tech-cyan/[0.1] [animation-delay:-7s]" />
        <div className="v2-grid absolute inset-0" />
      </div>
      <div className="relative z-10 w-full max-w-md">
        <div className="rounded-[28px] border border-white/10 bg-[#0b1020]/80 p-8 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-10">
          <div className="mb-8 flex justify-center">
            <Logo size="lg" />
          </div>

          <div className="mb-8 text-center">
            <Eyebrow className="!mb-4">Sign in</Eyebrow>
            <h1 className="font-display text-3xl font-bold tracking-tight text-tech-text">{t.title}</h1>
          </div>

          {error && (
            <div className="mb-6 flex items-center gap-3 rounded-2xl border border-tech-danger/30 bg-tech-danger/10 p-4 text-tech-danger">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-tech-text-dim">{t.email}</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-tech-text-muted" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-3.5 pl-11 pr-4 text-tech-text placeholder-tech-text-muted transition-colors focus:border-tech-accent/60 focus:outline-none focus:ring-2 focus:ring-tech-accent/20"
                  placeholder="email@example.com"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-tech-text-dim">{t.password}</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-tech-text-muted" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-3.5 pl-11 pr-4 text-tech-text placeholder-tech-text-muted transition-colors focus:border-tech-accent/60 focus:outline-none focus:ring-2 focus:ring-tech-accent/20"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? t.loading : t.submit}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
