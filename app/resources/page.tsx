import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  CreditCard,
  ExternalLink,
  Globe2,
  GraduationCap,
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
    <div className="min-h-screen bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-gradient-to-br from-blue-50 to-white">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <Eyebrow>
            <BookOpen size={13} /> Learn & prepare
          </Eyebrow>
          <h1 className="mt-5 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl">
            Small checks can prevent{' '}
            <span className="text-cyan-800">big problems.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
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
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-300/10 text-blue-800">
                  <Icon size={22} />
                </span>
                <span className="text-[10px] font-extrabold tracking-[.15em] text-cyan-800">
                  {tag}
                </span>
              </div>
              <h2 className="mt-5 text-xl font-extrabold">{title}</h2>
              <ol className="mt-5 space-y-3">
                {steps.map((step, j) => (
                  <li
                    key={step}
                    className="flex gap-3 text-sm leading-6 text-slate-600"
                  >
                    <span className="mt-0.5 text-xs font-black text-cyan-800">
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
            <LockKeyhole className="mt-1 shrink-0 text-amber-800" />
            <div>
              <h3 className="font-extrabold">
                Remember: AI is a helper, not a verdict.
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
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
            <ArrowRight className="text-blue-800" />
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
            <ArrowRight className="text-teal-800" />
          </Link>
        </div>
        <section
          aria-labelledby="more-learning-heading"
          className="mt-10 rounded-3xl border border-cyan-200 bg-gradient-to-br from-cyan-50 to-white p-6 sm:p-8"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-cyan-100 text-cyan-800">
                <GraduationCap size={24} />
              </span>
              <div>
                <p className="text-xs font-extrabold tracking-[.15em] text-cyan-800 uppercase">
                  More learning support
                </p>
                <h2
                  id="more-learning-heading"
                  className="mt-2 text-xl font-black text-slate-900"
                >
                  Explore Learning &amp; Power AI
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                  Browse learning courses or try its AI translator for
                  programming and human languages.
                </p>
              </div>
            </div>
            <a
              href="https://learningpowerai.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Learning and Power AI in a new tab"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-cyan-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-cyan-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800"
            >
              Visit learning platform <ExternalLink size={16} />
            </a>
          </div>
          <p className="mt-5 border-t border-cyan-200 pt-4 text-xs leading-5 text-slate-500">
            Learning &amp; Power AI is a separate external service. Shield
            System does not share your account or assistance-request details
            with it.
          </p>
        </section>
      </section>
    </div>
  );
}
