import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  CreditCard,
  Globe2,
  LockKeyhole,
  MessageCircleWarning,
  ShieldCheck,
} from 'lucide-react';
import { Eyebrow } from '@/components/ui';
export const metadata: Metadata = {
  title: 'Safety guides & learning resources',
};
const guides = [
  {
    icon: BriefcaseBusiness,
    tag: 'JOB SEEKERS',
    title: 'Check a job offer before you apply',
    steps: [
      'Find the employer website independently; do not rely only on the link in the message.',
      'Check whether the email domain matches the official organization.',
      'Be cautious of requests for application, training or processing fees.',
      'Contact the employer through a published phone number or email.',
    ],
  },
  {
    icon: Globe2,
    tag: 'LINK SAFETY',
    title: 'A safer way to inspect links',
    steps: [
      'Read the full domain, not just the logo or page title.',
      'Look for misspellings, extra words and look-alike characters.',
      'Do not sign in through unexpected links; open the official site yourself.',
      'HTTPS encrypts a connection but does not prove a website is legitimate.',
    ],
  },
  {
    icon: CreditCard,
    tag: 'PAYMENTS',
    title: 'Protect your money and account',
    steps: [
      'Never share a PIN, password, CVV or one-time verification code.',
      'Pause when someone demands urgent payment or secrecy.',
      'Verify payment requests using a separate trusted channel.',
      'If you paid a suspected scammer, contact your provider quickly.',
    ],
  },
  {
    icon: MessageCircleWarning,
    tag: 'MESSAGES',
    title: 'Spot social engineering',
    steps: [
      'Watch for urgency, threats, prizes or unusually attractive promises.',
      'Be careful when a sender asks you to move to a private channel.',
      'Check unexpected requests with the person using a known contact.',
      'Keep original messages if you need to report the incident.',
    ],
  },
];
export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-[#0a172b] text-white">
      <section className="border-b border-white/10 bg-gradient-to-br from-[#152b4a] to-[#0a172b]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <Eyebrow>
            <BookOpen size={13} /> Learn & prepare
          </Eyebrow>
          <h1 className="mt-5 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl">
            Small checks can prevent{' '}
            <span className="text-cyan-200">big problems.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
            Practical, plain-language guides for safer online decisions and
            community support requests.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          {guides.map(({ icon: Icon, tag, title, steps }, i) => (
            <article
              key={title}
              className="rounded-2xl border border-white/10 bg-[#101f35] p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-300/10 text-blue-200">
                  <Icon size={22} />
                </span>
                <span className="text-[10px] font-extrabold tracking-[.15em] text-cyan-200">
                  {tag}
                </span>
              </div>
              <h2 className="mt-5 text-xl font-extrabold">{title}</h2>
              <ol className="mt-5 space-y-3">
                {steps.map((step, j) => (
                  <li
                    key={step}
                    className="flex gap-3 text-sm leading-6 text-slate-400"
                  >
                    <span className="mt-0.5 text-xs font-black text-cyan-200">
                      {String(j + 1).padStart(2, '0')}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-amber-300/15 bg-amber-300/[.05] p-6">
          <div className="flex gap-3">
            <LockKeyhole className="mt-1 shrink-0 text-amber-200" />
            <div>
              <h3 className="font-extrabold">
                Remember: AI is a helper, not a verdict.
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Automated analysis can miss sophisticated scams or flag
                legitimate messages. A low risk score does not prove safety, and
                a warning sign does not by itself prove fraud. Verify important
                claims independently.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href="/shieldai"
            className="flex items-center justify-between rounded-xl border border-blue-300/20 bg-blue-300/[.06] p-5"
          >
            <span>
              <b className="block">Check a suspicious message</b>
              <span className="mt-1 block text-xs text-slate-500">
                Use ShieldAI's analysis workspace
              </span>
            </span>
            <ArrowRight className="text-blue-200" />
          </Link>
          <Link
            href="/hewahelp"
            className="flex items-center justify-between rounded-xl border border-teal-300/20 bg-teal-300/[.06] p-5"
          >
            <span>
              <b className="block">Request community support</b>
              <span className="mt-1 block text-xs text-slate-500">
                Open a HewaHelp request
              </span>
            </span>
            <ArrowRight className="text-teal-200" />
          </Link>
        </div>
      </section>
    </div>
  );
}
