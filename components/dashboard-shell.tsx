import Link from 'next/link';
import {
  Activity,
  BookOpen,
  HeartHandshake,
  LayoutDashboard,
  Shield,
  ShieldCheck,
  Siren,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { SignOut } from '@/components/sign-out';
import type { AppRole } from '@/lib/auth';

type DashboardShellProps = {
  role: AppRole;
  activeHref: string;
  name: string;
  email: string;
  title: string;
  description: string;
  children: ReactNode;
};

const navigation: Record<
  AppRole,
  { href: string; label: string; icon: typeof LayoutDashboard }[]
> = {
  USER: [
    { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
    { href: '/hewahelp', label: 'HewaHelp', icon: HeartHandshake },
    { href: '/shieldai', label: 'ShieldAI', icon: ShieldCheck },
    { href: '/resources', label: 'Safety resources', icon: BookOpen },
  ],
  RESPONDER: [
    { href: '/responder', label: 'Case workspace', icon: LayoutDashboard },
    { href: '/hewahelp', label: 'HewaHelp', icon: HeartHandshake },
    { href: '/resources', label: 'Safety resources', icon: BookOpen },
  ],
  ADMIN: [
    { href: '/admin', label: 'Overview', icon: LayoutDashboard },
    { href: '/responder', label: 'Case workspace', icon: Siren },
    { href: '/hewahelp', label: 'HewaHelp', icon: HeartHandshake },
    { href: '/resources', label: 'Safety resources', icon: BookOpen },
  ],
};

const roleLabels: Record<AppRole, string> = {
  USER: 'Community account',
  RESPONDER: 'Responder workspace',
  ADMIN: 'Administrator workspace',
};

export function DashboardShell({
  role,
  activeHref,
  name,
  email,
  title,
  description,
  children,
}: DashboardShellProps) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  return (
    <div className="min-h-[calc(100vh-76px)] bg-slate-50 text-slate-900">
      <div className="mx-auto grid max-w-[1600px] gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-7 lg:px-8 lg:py-8">
        <aside className="min-w-0">
          <div className="rounded-2xl border border-slate-200 bg-white p-3 lg:sticky lg:top-24">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-xl px-2 py-3"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan-300/10 text-cyan-800">
                <Shield size={20} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-extrabold text-slate-900">
                  Shield System
                </span>
                <span className="block truncate text-[11px] text-slate-500">
                  {roleLabels[role]}
                </span>
              </span>
            </Link>

            <nav
              aria-label="Dashboard navigation"
              className="mt-3 flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible"
            >
              {navigation[role].map(({ href, label, icon: Icon }) => {
                const active = activeHref === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                      active
                        ? 'bg-cyan-300/10 text-cyan-900 ring-1 ring-inset ring-cyan-200/15'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <Icon size={17} aria-hidden="true" />
                    {label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 hidden border-t border-slate-200 pt-4 lg:block">
              <div className="flex items-center gap-3 px-2">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-700 text-xs font-bold text-slate-900">
                  {initials || <Activity size={15} />}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-slate-700">
                    {name}
                  </span>
                  <span className="block truncate text-xs text-slate-500">
                    {email}
                  </span>
                </span>
              </div>
              <div className="mt-3 px-2">
                <SignOut />
              </div>
            </div>
          </div>
        </aside>

        <main className="min-w-0">
          <header className="mb-6 flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold tracking-[.15em] text-cyan-800 uppercase">
                {roleLabels[role]}
              </p>
              <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
                {title}
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                {description}
              </p>
            </div>
            <div className="flex items-center gap-3 lg:hidden">
              <span className="min-w-0 truncate text-xs text-slate-500">
                {email}
              </span>
              <SignOut />
            </div>
          </header>
          {children}
        </main>
      </div>
    </div>
  );
}
