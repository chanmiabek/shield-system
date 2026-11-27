'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

type Mode = 'login' | 'register' | 'forgot' | 'reset';
export function AuthForm({ mode }: { mode: Mode }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      const supabase = createClient();
      if (mode === 'register') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { display_name: name },
            emailRedirectTo: `${location.origin}/auth/callback`,
          },
        });
        if (error) throw error;
        setMessage(
          'Check your email to confirm your account. New accounts receive the standard user role.',
        );
      } else if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        router.push('/dashboard');
        router.refresh();
      } else if (mode === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${location.origin}/auth/callback?next=/auth/reset-password`,
        });
        if (error) throw error;
        setMessage(
          'If an account exists for that address, a password-reset link has been sent.',
        );
      } else {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        setMessage('Password updated. You can now sign in.');
        router.push('/auth/login');
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setBusy(false);
    }
  }
  const titles = {
    login: 'Welcome back',
    register: 'Create your account',
    forgot: 'Reset your password',
    reset: 'Choose a new password',
  };
  return (
    <form
      onSubmit={submit}
      className="w-full max-w-md space-y-4 rounded-2xl border border-white/10 bg-[#101f35] p-7 text-white shadow-xl"
    >
      <h1 className="text-2xl font-black">{titles[mode]}</h1>

      {mode === 'register' && (
        <label className="block text-sm">
          Full name
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            className="mt-2 w-full rounded-lg border border-white/15 bg-[#091629] p-3"
          />
        </label>
      )}
      {mode !== 'reset' && (
        <label className="block text-sm">
          Email address
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            className="mt-2 w-full rounded-lg border border-white/15 bg-[#091629] p-3"
          />
        </label>
      )}
      {(mode === 'login' || mode === 'register' || mode === 'reset') && (
        <label className="block text-sm">
          {' '}
          {mode === 'reset' ? 'New password' : 'Password'}
          <input
            required
            minLength={10}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={
              mode === 'login' ? 'current-password' : 'new-password'
            }
            className="mt-2 w-full rounded-lg border border-white/15 bg-[#091629] p-3"
          />
          <span className="mt-1 block text-xs text-slate-400">
            Use at least 10 characters.
          </span>
        </label>
      )}
      <button
        disabled={busy}
        className="w-full rounded-lg bg-cyan-300 px-4 py-3 font-bold text-slate-950 disabled:opacity-50"
      >
        {busy
          ? 'Please wait…'
          : mode === 'login'
            ? 'Sign in'
            : mode === 'register'
              ? 'Register'
              : mode === 'forgot'
                ? 'Send reset link'
                : 'Update password'}
      </button>
      {message && (
        <p
          role="status"
          className="rounded-lg bg-white/5 p-3 text-sm text-cyan-100"
        >
          {message}
        </p>
      )}
      <div className="flex flex-wrap gap-4 text-sm text-cyan-200">
        {mode === 'login' && (
          <>
            <Link href="/auth/forgot-password">Forgot password?</Link>
            <Link href="/auth/register">Create account</Link>
          </>
        )}
        {mode === 'register' && (
          <Link href="/auth/login">Already registered? Sign in</Link>
        )}
        {(mode === 'forgot' || mode === 'reset') && (
          <Link href="/auth/login">Back to sign in</Link>
        )}
      </div>
    </form>
  );
}
