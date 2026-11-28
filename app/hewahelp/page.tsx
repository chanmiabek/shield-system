import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  HeartHandshake,
  LifeBuoy,
  Siren,
} from 'lucide-react';
import { HewaHelpForm } from '@/components/hewahelp-form';
import { Eyebrow } from '@/components/ui';
export const metadata: Metadata = { title: 'HewaHelp · Community assistance' };
export default function HewaHelpPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-gradient-to-br from-teal-50 via-cyan-50 to-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[1fr_.65fr] lg:items-center lg:px-8 lg:py-16">
          <div>
            <Eyebrow>
              <HeartHandshake size={13} /> Community assistance
            </Eyebrow>
            <h1 className="mt-5 max-w-2xl text-4xl leading-tight font-black tracking-tight sm:text-5xl">
              When support is needed,{' '}
              <span className="text-teal-800">make the next step clear.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
              HewaHelp provides a structured way to submit community emergency
              reports and requests for essential assistance, with AI-supported
              triage for human review.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#request-form"
                className="rounded-xl bg-teal-300 px-5 py-3 text-sm font-extrabold text-[#082039] hover:bg-teal-200"
              >
                Make a request <ArrowRight className="ml-1 inline" size={16} />
              </a>
              <Link
                href="/resources"
                className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-100"
              >
                Read safety guidance
              </Link>
            </div>
          </div>
          <div>
            <figure className="relative min-h-[290px] overflow-hidden rounded-3xl border border-slate-200 shadow-2xl shadow-black/20 sm:min-h-[360px]">
              <Image
                src="/images/carousel-1.jpg"
                alt="Two people sharing a thoughtful conversation in a calm setting"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-teal-200/20 bg-white/80 px-3 py-1.5 text-xs font-bold text-teal-900 backdrop-blur">
                  <HeartHandshake size={14} /> A supportive next step
                </span>
                <p className="mt-3 max-w-sm text-xs leading-5 text-white/90">
                  Illustrative photo — not a depiction of a Shield System user
                  or case.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,.8fr)] lg:px-8 lg:py-16">
        <div id="request-form">
          <div className="mb-5">
            <p className="text-xs font-extrabold tracking-[.16em] text-teal-800 uppercase">
              New assistance request
            </p>
            <h2 className="mt-2 text-2xl font-black">
              Share what is happening.
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Complete the form. A reference is generated after submission.
            </p>
          </div>
          <HewaHelpForm />
        </div>
        <aside className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <Siren className="text-rose-800" size={23} />
            <h3 className="mt-4 text-lg font-extrabold">
              If this is an emergency
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Do not wait for a web form response. Contact local emergency
              services, a nearby health facility or a trusted response
              organization directly.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <LifeBuoy className="text-teal-800" size={23} />
            <h3 className="mt-4 text-lg font-extrabold">
              What can you request?
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-600">
              {[
                'Medical support',
                'Food assistance',
                'Safe shelter',
                'Water access',
                'Fire response',
                'Protection',
                'Transport',
                'Missing person',
              ].map((x) => (
                <li key={x} className="rounded-lg bg-slate-50 px-3 py-2">
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-teal-300/15 bg-teal-300/[.05] p-6">
            <h3 className="font-extrabold text-teal-900">What happens next?</h3>
            <ol className="mt-4 space-y-4">
              {[
                'Submit your request and receive a reference.',
                'AI may summarize and suggest a triage level.',
                'An authorized human team must review and coordinate any response.',
              ].map((s, i) => (
                <li
                  key={s}
                  className="flex gap-3 text-xs leading-5 text-slate-600"
                >
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal-300/15 font-black text-teal-800">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </section>
    </div>
  );
}
