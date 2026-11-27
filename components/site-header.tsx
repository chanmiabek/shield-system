'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, ShieldCheck, X } from 'lucide-react';
const links = [
  { href: '/dashboard', label: 'Overview' },
  { href: '/hewahelp', label: 'HewaHelp' },
  { href: '/shieldai', label: 'ShieldAI' },
  { href: '/resources', label: 'Resources' },
];
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a1629]/95 text-white backdrop-blur-xl">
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
              Shield<span className="text-cyan-300">System</span>
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[.2em] text-slate-400">
              Protection · intelligence · response
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate-300 transition hover:text-cyan-300"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/auth/login"
            className="text-sm font-semibold text-slate-300 hover:text-cyan-300"
          >
            Sign in
          </Link>
          <Link
            href="/auth/register"
            className="rounded-full border border-white/15 px-4 py-2.5 text-sm font-bold"
          >
            Register
          </Link>
          <Link
            href="/hewahelp"
            className="rounded-full bg-cyan-300 px-5 py-2.5 text-sm font-extrabold text-[#092039] transition hover:bg-cyan-200"
          >
            Get support
          </Link>
        </nav>
        <button
          className="rounded-lg border border-white/15 p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-white/10 bg-[#0a1629] px-5 py-4 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-200 hover:bg-white/5"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/auth/login"
            onClick={() => setOpen(false)}
            className="block rounded-lg px-3 py-3 text-sm text-cyan-200"
          >
            Sign in
          </Link>
          <Link
            href="/auth/register"
            onClick={() => setOpen(false)}
            className="block rounded-lg px-3 py-3 text-sm text-cyan-200"
          >
            Register
          </Link>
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
