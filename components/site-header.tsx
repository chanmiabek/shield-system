'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, ShieldCheck, X } from 'lucide-react';
import type { AuthChangeEvent, Session } from '@supabase/supabase-js';
import { SignOut } from '@/components/sign-out';
import { createClient } from '@/lib/supabase/client';

const links = [
  { href: '/dashboard', label: 'Overview' },
  { href: '/hewahelp', label: 'HewaHelp' },
  { href: '/shieldai', label: 'ShieldAI' },
  { href: '/resources', label: 'Resources' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    if (
      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
      !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ) {
      return;
    }

    const supabase = createClient();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event: AuthChangeEvent, session: Session | null) => {
        setSignedIn(Boolean(session?.user));
      },
    );

    return () => subscription.unsubscribe();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 text-slate-900 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-blue-500 text-[#071629]">
            <ShieldCheck size={23} />
          </span>
          <span>
            <span className="block text-[15px] font-extrabold tracking-tight">
              Shield<span className="text-cyan-800">System</span>
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[.2em] text-slate-600">
              Protection · intelligence · response
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-cyan-800"
            >
              {link.label}
            </Link>
          ))}
          {signedIn ? (
            <>
              <Link
                href="/dashboard"
                className="text-sm font-semibold text-cyan-800 hover:text-slate-900"
              >
                My account
              </Link>
              <SignOut />
            </>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="text-sm font-semibold text-slate-600 hover:text-cyan-800"
              >
                Sign in
              </Link>
              <Link
                href="/auth/register"
                className="rounded-full border border-slate-300 px-4 py-2.5 text-sm font-bold"
              >
                Register
              </Link>
            </>
          )}
          <Link
            href="/hewahelp"
            className="rounded-full bg-cyan-300 px-5 py-2.5 text-sm font-extrabold text-[#092039] transition hover:bg-cyan-200"
          >
            Get support
          </Link>
        </nav>
        <button
          className="rounded-lg border border-slate-300 p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              {link.label}
            </Link>
          ))}
          {signedIn ? (
            <>
              <Link
                href="/dashboard"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 text-sm text-cyan-800"
              >
                My account
              </Link>
              <div className="px-3 py-2">
                <SignOut />
              </div>
            </>
          ) : (
            <>
              <Link
                href="/auth/login"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 text-sm text-cyan-800"
              >
                Sign in
              </Link>
              <Link
                href="/auth/register"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 text-sm text-cyan-800"
              >
                Register
              </Link>
            </>
          )}
          <Link
            href="/hewahelp"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-lg bg-cyan-300 px-3 py-3 text-center text-sm font-bold text-[#092039]"
          >
            Get support
          </Link>
        </nav>
      )}
    </header>
  );
}
