import Link from 'next/link';
import { ExternalLink, ShieldCheck } from 'lucide-react';
export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-2 text-slate-900">
            <ShieldCheck className="text-cyan-800" />
            <b>Shield System</b>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-6">
            Practical tools for safer digital decisions and coordinated
            community support. Built to inform and connect — not replace
            emergency professionals.
          </p>
        </div>
        <div>
          <b className="text-sm text-slate-900">Services</b>
          <div className="mt-4 grid gap-3 text-sm">
            <Link href="/hewahelp" className="hover:text-cyan-800">
              HewaHelp · Community response
            </Link>
            <Link href="/shieldai" className="hover:text-cyan-800">
              ShieldAI · Digital safety
            </Link>
            <Link href="/resources" className="hover:text-cyan-800">
              Safety resources
            </Link>
            <a
              href="https://learningpowerai.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-cyan-800"
            >
              Learning &amp; Power AI <ExternalLink size={13} />
            </a>
          </div>
        </div>
        <div>
          <b className="text-sm text-slate-900">Important</b>
          <p className="mt-4 text-sm leading-6">
            For immediate danger, contact local emergency services directly.
            Submitting a form here does not send responders or guarantee
            assistance.
          </p>
        </div>
      </div>
      <div className="border-t border-slate-200 py-5 text-center text-xs">
        © {new Date().getFullYear()} Shield System. Independent community
        protection project.
      </div>
    </footer>
  );
}
