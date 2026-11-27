import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  ChevronRight,
  HeartHandshake,
  LockKeyhole,
  RadioTower,
  ShieldCheck,
  Siren,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui';

const stories = [
  {
    tag: 'DIGITAL SAFETY',
    title:
      'A job offer asks you to pay a registration fee. What should you check?',
    text: 'Learn how to slow down, verify an employer independently and protect your money.',
    href: '/shieldai',
    icon: BriefcaseBusiness,
    tone: 'from-blue-500/20 to-cyan-400/5',
  },
  {
    tag: 'COMMUNITY RESPONSE',
    title: 'How to make a clear, useful assistance request',
    text: 'Share the essentials, choose a category and understand what happens after submission.',
    href: '/hewahelp',
    icon: HeartHandshake,
    tone: 'from-teal-500/20 to-emerald-400/5',
  },
  {
    tag: 'PRACTICAL GUIDE',
    title: 'Before you tap: a quick link-safety checklist',
    text: 'Check the domain, watch for look-alike addresses and never enter credentials from an unexpected link.',
    href: '/resources',
    icon: LockKeyhole,
    tone: 'from-violet-500/20 to-blue-400/5',
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-grid relative overflow-hidden border-b border-white/10 bg-[#0a172b] text-white">
        <div className="pointer-events-none absolute -right-24 -top-32 h-[500px] w-[500px] rounded-full bg-cyan-400/10 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-44 left-1/4 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[100px]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-12 lg:grid-cols-[1.12fr_.88fr] lg:items-center lg:px-8 lg:pb-20 lg:pt-16">
          <div>
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-cyan-200">
                Community-powered protection
              </span>
              <span className="text-xs text-slate-500">
                A safer next step starts here
              </span>
            </div>
            <h1 className="max-w-3xl text-4xl leading-[1.08] font-black tracking-[-.045em] sm:text-5xl lg:text-[64px]">
              Support when it matters.{' '}
              <span className="bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text text-transparent">
                Confidence online.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              One coordinated platform for community protection and digital
              safety. Request community assistance with HewaHelp or check
              suspicious messages and offers with ShieldAI.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/dashboard">
                <Button variant="secondary">
                  Open operations dashboard <ArrowRight size={16} />
                </Button>
              </Link>
              <Link href="/hewahelp">
                <Button>
                  Request assistance <ArrowRight size={16} />
                </Button>
              </Link>
              <Link href="/shieldai">
                <Button variant="secondary">
                  <ShieldCheck size={16} /> Check a suspicious message
                </Button>
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-6 text-xs font-semibold text-slate-400">
              <span className="flex items-center gap-2">
                <BadgeCheck size={15} className="text-teal-300" /> Clear next
                steps
              </span>
              <span className="flex items-center gap-2">
                <LockKeyhole size={15} className="text-teal-300" />{' '}
                Privacy-conscious
              </span>
              <span className="flex items-center gap-2">
                <Sparkles size={15} className="text-teal-300" /> Gemini-powered
                when configured
              </span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute inset-8 rounded-full bg-cyan-300/10 blur-3xl" />
            <div className="relative rounded-[30px] border border-white/10 bg-gradient-to-br from-[#18314d] via-[#112640] to-[#101c31] p-5 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[.16em] text-cyan-200 uppercase">
                    Your safety hub
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Choose the support you need
                  </p>
                </div>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/5 text-cyan-200">
                  <ShieldCheck size={22} />
                </span>
              </div>
              <div className="mt-6 grid gap-3">
                <Link
                  href="/hewahelp"
                  className="group rounded-2xl border border-teal-300/20 bg-gradient-to-r from-teal-400/10 to-transparent p-5 transition hover:border-teal-200/50 hover:bg-teal-300/10"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-300/15 text-teal-200">
                      <HeartHandshake size={22} />
                    </span>
                    <ArrowRight className="text-slate-500 transition group-hover:translate-x-1 group-hover:text-teal-200" />
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold">HewaHelp</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    Report an emergency or request essential support.
                  </p>
                  <span className="mt-4 inline-flex text-xs font-bold text-teal-200">
                    Open community support <ChevronRight size={14} />
                  </span>
                </Link>
                <Link
                  href="/shieldai"
                  className="group rounded-2xl border border-blue-300/20 bg-gradient-to-r from-blue-400/10 to-transparent p-5 transition hover:border-blue-200/50 hover:bg-blue-300/10"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-300/15 text-blue-200">
                      <ShieldCheck size={22} />
                    </span>
                    <ArrowRight className="text-slate-500 transition group-hover:translate-x-1 group-hover:text-blue-200" />
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold">ShieldAI</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    Review suspicious links, messages and job offers.
                  </p>
                  <span className="mt-4 inline-flex text-xs font-bold text-blue-200">
                    Start a safety scan <ChevronRight size={14} />
                  </span>
                </Link>
              </div>
              <div className="mt-5 flex items-center justify-between rounded-xl border border-white/5 bg-black/10 px-4 py-3">
                <span className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-300" />{' '}
                  Services available
                </span>
                <span className="text-[10px] font-semibold text-slate-500">
                  Always verify critical information
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0c1b30] text-white">
        <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-amber-300/10 p-2 text-amber-200">
                <RadioTower size={18} />
              </span>
              <div>
                <p className="text-xs font-extrabold tracking-[.15em] text-amber-200 uppercase">
                  Safety notice
                </p>
                <p className="mt-0.5 text-sm text-slate-300">
                  If someone is in immediate danger, contact local emergency
                  services directly.
                </p>
              </div>
            </div>
            <Link
              href="/resources"
              className="text-xs font-bold text-cyan-200 hover:text-white"
            >
              See safety guidance{' '}
              <ArrowRight className="ml-1 inline" size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#0a172b] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold tracking-[.17em] text-cyan-300 uppercase">
                Explore the services
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                The right help, in a few steps.
              </h2>
            </div>
            <span className="hidden text-sm text-slate-500 sm:block">
              Two services · One shared mission
            </span>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <article className="rounded-3xl border border-teal-300/15 bg-gradient-to-br from-[#123747] to-[#10243a] p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <span className="rounded-xl bg-teal-300/15 p-3 text-teal-200">
                  <HeartHandshake size={25} />
                </span>
                <span className="text-[11px] font-bold tracking-[.15em] text-teal-200 uppercase">
                  01 / Community care
                </span>
              </div>
              <h3 className="mt-7 text-2xl font-black">HewaHelp</h3>
              <p className="mt-3 max-w-lg text-sm leading-7 text-slate-300">
                A structured way to share an urgent concern or ask for food,
                water, shelter, healthcare and other support. Requests are
                routed for human review when connected to an operating team.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs text-slate-300">
                {[
                  'Emergency reports',
                  'Assistance requests',
                  'AI triage support',
                  'Reference tracking',
                ].map((x) => (
                  <span
                    key={x}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-2"
                  >
                    {x}
                  </span>
                ))}
              </div>
              <Link
                href="/hewahelp"
                className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-teal-200 hover:text-white"
              >
                Visit HewaHelp <ArrowRight size={16} />
              </Link>
            </article>
            <article className="rounded-3xl border border-blue-300/15 bg-gradient-to-br from-[#172f56] to-[#101f39] p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <span className="rounded-xl bg-blue-300/15 p-3 text-blue-200">
                  <ShieldCheck size={25} />
                </span>
                <span className="text-[11px] font-bold tracking-[.15em] text-blue-200 uppercase">
                  02 / Digital confidence
                </span>
              </div>
              <h3 className="mt-7 text-2xl font-black">ShieldAI</h3>
              <p className="mt-3 max-w-lg text-sm leading-7 text-slate-300">
                Review suspicious messages, recruitment offers and website
                addresses. Understand warning signs, what is known, what still
                needs checking and what to do next.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs text-slate-300">
                {[
                  'Message analysis',
                  'Job offer checks',
                  'URL review',
                  'Safety education',
                ].map((x) => (
                  <span
                    key={x}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-2"
                  >
                    {x}
                  </span>
                ))}
              </div>
              <Link
                href="/shieldai"
                className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-blue-200 hover:text-white"
              >
                Visit ShieldAI <ArrowRight size={16} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-[#0e1e33] py-16 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-extrabold tracking-[.17em] text-cyan-300 uppercase">
                Guides & updates
              </p>
              <h2 className="mt-3 text-3xl font-black">Know before you act.</h2>
            </div>
            <Link
              href="/resources"
              className="hidden text-sm font-bold text-cyan-200 sm:block"
            >
              All resources <ArrowRight className="ml-1 inline" size={15} />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {stories.map((story, i) => {
              const Icon = story.icon;
              return (
                <Link
                  href={story.href}
                  key={story.title}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#12243b] transition hover:-translate-y-1 hover:border-cyan-300/30"
                >
                  <div
                    className={`relative flex h-36 items-end bg-gradient-to-br ${story.tone} p-5`}
                  >
                    <div className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-white/80">
                      <Icon size={23} />
                    </div>
                    <span className="text-[10px] font-extrabold tracking-[.17em] text-cyan-200">
                      {story.tag}
                    </span>
                    <span className="absolute bottom-5 right-5 text-4xl font-black text-white/10">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg leading-6 font-extrabold group-hover:text-cyan-200">
                      {story.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-400">
                      {story.text}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold text-cyan-200">
                      Read the guide <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="bg-[#0a172b] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-5 sm:flex-row sm:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-black">
              A question, a concern, or a suspicious message?
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Start with the service that fits what you need.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/hewahelp">
              <Button>
                <Siren size={16} /> Get community support
              </Button>
            </Link>
            <Link href="/shieldai">
              <Button variant="secondary">
                <ShieldCheck size={16} /> Scan with ShieldAI
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
