import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#071326] text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-2 text-white">
            <ShieldCheck className="text-cyan-300" />
            <b>Shield System</b>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-6">
            Practical tools for safer digital decisions and coordinated
            community support. Built to inform and connect — not replace
            emergency professionals.
          </p>
        </div>
        <div>
          <b className="text-sm text-white">Services</b>
          <div className="mt-4 grid gap-3 text-sm">
            <Link href="/hewahelp" className="hover:text-cyan-300">
              HewaHelp · Community response
            </Link>
            <Link href="/shieldai" className="hover:text-cyan-300">
              ShieldAI · Digital safety
            </Link>
            <Link href="/resources" className="hover:text-cyan-300">
              Safety resources
            </Link>
          </div>
        </div>
        <div>
          <b className="text-sm text-white">Important</b>
          <p className="mt-4 text-sm leading-6">
            For immediate danger, contact local emergency services directly.
            Submitting a form here does not send responders or guarantee
            assistance.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">
        © {new Date().getFullYear()} Shield System. Independent community
        protection project.
      </div>
    </footer>
  );
}
