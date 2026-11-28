import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  ChevronRight,
  ExternalLink,
  GraduationCap,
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
    image: '/images/blog-1.jpg',
    imageAlt: 'People reviewing charts together at a table',
  },
  {
    tag: 'COMMUNITY RESPONSE',
    title: 'How to make a clear, useful assistance request',
    text: 'Share the essentials, choose a category and understand what happens after submission.',
    href: '/hewahelp',
    icon: HeartHandshake,
    tone: 'from-teal-500/20 to-emerald-400/5',
    image: '/images/blog-2.jpg',
    imageAlt: 'Colleagues working together around a table',
  },
  {
    tag: 'PRACTICAL GUIDE',
    title: 'Before you tap: a quick link-safety checklist',
    text: 'Check the domain, watch for look-alike addresses and never enter credentials from an unexpected link.',
    href: '/resources',
    icon: LockKeyhole,
    tone: 'from-violet-500/20 to-blue-400/5',
    image: '/images/blog-3.jpg',
    imageAlt: 'A team collaborating around a shared workspace',
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-grid relative overflow-hidden border-b border-slate-200 bg-white text-slate-900">
        <Image
          src="/images/background.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none object-cover opacity-25"
        />
        <div className="pointer-events-none absolute -right-24 -top-32 h-[500px] w-[500px] rounded-full bg-cyan-400/10 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-44 left-1/4 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[100px]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-12 lg:grid-cols-[1.12fr_.88fr] lg:items-center lg:px-8 lg:pb-20 lg:pt-16">
          <div>
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-cyan-800">
                Community-powered protection
              </span>
              <span className="text-xs text-slate-500">
                A safer next step starts here
              </span>
            </div>
            <h1 className="max-w-3xl text-4xl leading-[1.08] font-black tracking-[-.045em] sm:text-5xl lg:text-[64px]">
              Support when it matters.{' '}
              <span className="bg-gradient-to-r from-cyan-800 via-sky-700 to-blue-800 bg-clip-text text-transparent">
                Confidence online.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              One coordinated platform for community protection and digital
              safety. Request community assistance with HewaHelp or check
              suspicious messages and offers with ShieldAI.
            </p>
            <div className="relative mt-6 h-28 max-w-xl overflow-hidden rounded-2xl border border-slate-200 sm:h-36">
              <Image
                src="/images/carousel-1.jpg"
                alt="Community members collaborating in an illustrative workshop"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-slate-950/25" />
              <p className="absolute bottom-3 left-4 text-xs font-bold text-white">
                Shared information. Safer decisions.
              </p>
            </div>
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
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-slate-200 pt-6 text-xs font-semibold text-slate-600">
              <span className="flex items-center gap-2">
                <BadgeCheck size={15} className="text-teal-800" /> Clear next
                steps
              </span>
              <span className="flex items-center gap-2">
                <LockKeyhole size={15} className="text-teal-800" />{' '}
                Privacy-conscious
              </span>
              <span className="flex items-center gap-2">
                <Sparkles size={15} className="text-teal-800" /> Gemini-powered
                when configured
              </span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute inset-8 rounded-full bg-cyan-300/10 blur-3xl" />
            <div className="relative rounded-[30px] border border-slate-200 bg-gradient-to-br from-white via-cyan-50 to-slate-50 p-5 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[.16em] text-cyan-800 uppercase">
                    Your safety hub
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Choose the support you need
                  </p>
                </div>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-100 text-cyan-800">
                  <ShieldCheck size={22} />
                </span>
              </div>
              <div className="mt-6 grid gap-3">
                <Link
                  href="/hewahelp"
                  className="group rounded-2xl border border-teal-300/20 bg-gradient-to-r from-teal-400/10 to-transparent p-5 transition hover:border-teal-200/50 hover:bg-teal-300/10"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-300/15 text-teal-800">
                      <HeartHandshake size={22} />
                    </span>
                    <ArrowRight className="text-slate-500 transition group-hover:translate-x-1 group-hover:text-teal-800" />
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold">HewaHelp</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Report an emergency or request essential support.
                  </p>
                  <span className="mt-4 inline-flex text-xs font-bold text-teal-800">
                    Open community support <ChevronRight size={14} />
                  </span>
                </Link>
                <Link
                  href="/shieldai"
                  className="group rounded-2xl border border-blue-300/20 bg-gradient-to-r from-blue-400/10 to-transparent p-5 transition hover:border-blue-200/50 hover:bg-blue-300/10"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-300/15 text-blue-800">
                      <ShieldCheck size={22} />
                    </span>
                    <ArrowRight className="text-slate-500 transition group-hover:translate-x-1 group-hover:text-blue-800" />
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold">ShieldAI</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Review suspicious links, messages and job offers.
                  </p>
                  <span className="mt-4 inline-flex text-xs font-bold text-blue-800">
                    Start a safety scan <ChevronRight size={14} />
                  </span>
                </Link>
              </div>
              <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-100 px-4 py-3">
                <span className="flex items-center gap-2 text-xs text-slate-600">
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

      <section className="border-b border-slate-200 bg-cyan-50 py-12 text-slate-900 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 lg:grid-cols-[1fr_.9fr] lg:px-8">
          <div className="relative min-h-[260px] overflow-hidden rounded-3xl border border-slate-200 sm:min-h-[340px]">
            <Image
              src="/images/about-1.jpg"
              alt="Two people sharing a thoughtful conversation in a calm setting"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
            <p className="absolute bottom-4 left-5 text-xs font-medium text-white/90">
              Illustrative photo — not a depiction of a Shield System user or case.
            </p>
          </div>
          <div className="py-2">
            <p className="text-xs font-extrabold tracking-[.17em] text-teal-800 uppercase">
              Community support
            </p>
            <h2 className="mt-3 max-w-xl text-3xl font-black tracking-tight sm:text-4xl">
              A conversation can be a first step.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
              Finding practical support can start by explaining what is
              happening. HewaHelp gives you a structured way to share a request
              for human review — it does not provide counseling or emergency
              dispatch.
            </p>
            <Link
              href="/hewahelp"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-sm font-extrabold text-[#082039] transition hover:bg-teal-200"
            >
              Explore HewaHelp <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-14 text-slate-900 sm:py-18">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
          <div className="order-2 lg:order-1">
            <p className="text-xs font-extrabold tracking-[.17em] text-blue-800 uppercase">
              People working together
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Built around clear information and human review.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
              Shield System brings practical digital-safety checks and
              structured community support into one place. Any people pictured
              here are illustrative; they are not identified staff or service
              users.
            </p>
            <Link
              href="/resources"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-800 hover:text-slate-900"
            >
              Explore our safety guides <ArrowRight size={15} />
            </Link>
          </div>
          <div className="order-1 grid grid-cols-2 gap-3 lg:order-2">
            <div className="relative min-h-[190px] overflow-hidden rounded-2xl border border-slate-200 sm:min-h-[250px]">
              <Image
                src="/images/about-2.jpg"
                alt="A diverse group collaborating around a laptop"
                fill
                sizes="(max-width: 1024px) 50vw, 35vw"
                className="object-cover"
              />
            </div>
            <div className="relative mt-8 min-h-[190px] overflow-hidden rounded-2xl border border-slate-200 sm:min-h-[250px]">
              <Image
                src="/images/carousel-2.jpg"
                alt="Two colleagues celebrating a shared success"
                fill
                sizes="(max-width: 1024px) 50vw, 35vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 text-slate-900">
        <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-amber-300/10 p-2 text-amber-800">
                <RadioTower size={18} />
              </span>
              <div>
                <p className="text-xs font-extrabold tracking-[.15em] text-amber-800 uppercase">
                  Safety notice
                </p>
                <p className="mt-0.5 text-sm text-slate-600">
                  If someone is in immediate danger, contact local emergency
                  services directly.
                </p>
              </div>
            </div>
            <Link
              href="/resources"
              className="text-xs font-bold text-cyan-800 hover:text-slate-900"
            >
              See safety guidance{' '}
              <ArrowRight className="ml-1 inline" size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 text-slate-900 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold tracking-[.17em] text-cyan-800 uppercase">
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
            <article className="rounded-3xl border border-teal-300/15 bg-gradient-to-br from-teal-50 to-white p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <span className="rounded-xl bg-teal-300/15 p-3 text-teal-800">
                  <HeartHandshake size={25} />
                </span>
                <span className="text-[11px] font-bold tracking-[.15em] text-teal-800 uppercase">
                  01 / Community care
                </span>
              </div>
              <h3 className="mt-7 text-2xl font-black">HewaHelp</h3>
              <p className="mt-3 max-w-lg text-sm leading-7 text-slate-600">
                A structured way to share an urgent concern or ask for food,
                water, shelter, healthcare and other support. Requests are
                routed for human review when connected to an operating team.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs text-slate-600">
                {[
                  'Emergency reports',
                  'Assistance requests',
                  'AI triage support',
                  'Reference tracking',
                ].map((x) => (
                  <span
                    key={x}
                    className="rounded-full border border-slate-200 bg-slate-100 px-3 py-2"
                  >
                    {x}
                  </span>
                ))}
              </div>
              <Link
                href="/hewahelp"
                className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-teal-800 hover:text-slate-900"
              >
                Visit HewaHelp <ArrowRight size={16} />
              </Link>
            </article>
            <article className="rounded-3xl border border-blue-300/15 bg-gradient-to-br from-blue-50 to-white p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <span className="rounded-xl bg-blue-300/15 p-3 text-blue-800">
                  <ShieldCheck size={25} />
                </span>
                <span className="text-[11px] font-bold tracking-[.15em] text-blue-800 uppercase">
                  02 / Digital confidence
                </span>
              </div>
              <h3 className="mt-7 text-2xl font-black">ShieldAI</h3>
              <p className="mt-3 max-w-lg text-sm leading-7 text-slate-600">
                Review suspicious messages, recruitment offers and website
                addresses. Understand warning signs, what is known, what still
                needs checking and what to do next.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs text-slate-600">
                {[
                  'Message analysis',
                  'Job offer checks',
                  'URL review',
                  'Safety education',
                ].map((x) => (
                  <span
                    key={x}
                    className="rounded-full border border-slate-200 bg-slate-100 px-3 py-2"
                  >
                    {x}
                  </span>
                ))}
              </div>
              <Link
                href="/shieldai"
                className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-blue-800 hover:text-slate-900"
              >
                Visit ShieldAI <ArrowRight size={16} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-100 py-16 text-slate-900">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-extrabold tracking-[.17em] text-cyan-800 uppercase">
                Guides & updates
              </p>
              <h2 className="mt-3 text-3xl font-black">Know before you act.</h2>
            </div>
            <Link
              href="/resources"
              className="hidden text-sm font-bold text-cyan-800 sm:block"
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
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-cyan-300/30"
                >
                  <div
                    className={`relative flex h-40 items-end overflow-hidden bg-gradient-to-br ${story.tone} p-5`}
                  >
                    <Image
                      src={story.image}
                      alt={story.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-slate-950/5" />
                    <div className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-2xl border border-slate-200 bg-slate-100 text-slate-900/90">
                      <Icon size={23} />
                    </div>
                    <span className="relative z-10 text-[10px] font-extrabold tracking-[.17em] text-white">
                      {story.tag}
                    </span>
                    <span className="absolute bottom-5 right-5 z-10 text-4xl font-black text-white/50">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg leading-6 font-extrabold group-hover:text-cyan-800">
                      {story.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {story.text}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold text-cyan-800">
                      Read the guide <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="bg-white py-14 text-slate-900">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-5 sm:flex-row sm:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-black">
              A question, a concern, or a suspicious message?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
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
            <a
              href="https://learningpowerai.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-extrabold text-slate-700 transition hover:bg-slate-100"
            >
              <GraduationCap size={16} /> More learning support
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
