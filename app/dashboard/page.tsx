import { redirect } from 'next/navigation';
import { getIdentity } from '@/lib/auth';
import Link from 'next/link';
import { SignOut } from '@/components/sign-out';
import { createClient } from '@/lib/supabase/server';

export const metadata = { title: 'My Shield dashboard' };

export default async function DashboardPage() {
  const identity = await getIdentity();
  if (!identity) redirect('/auth/login');

  const role = identity.profile.role;
  if (role === 'ADMIN') redirect('/admin');
  if (role === 'RESPONDER') redirect('/responder');

  const supabase = await createClient();
  const { data: cases } = await supabase
    .from('emergency_requests')
    .select('reference,title,status,created_at')
    .eq('user_id', identity.user.id)
    .order('created_at', { ascending: false })
    .limit(50);

  return (
    <main className="min-h-screen bg-[#091629] px-5 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">
          Registered user
        </p>
        <h1 className="mt-2 text-3xl font-black">Your assistance dashboard</h1>
        <div className="mt-2 flex items-center gap-4 text-slate-400">
          <p>Signed in as {identity.user.email}</p>
          <SignOut />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            className="rounded-lg bg-cyan-300 px-5 py-3 font-bold text-slate-950"
            href="/hewahelp"
          >
            Submit assistance request
          </Link>
          <Link
            className="rounded-lg border border-white/15 px-5 py-3"
            href="/shieldai"
          >
            Open ShieldAI
          </Link>
        </div>
        <section className="mt-10 rounded-2xl border border-white/10 bg-[#101f35] p-6">
          <h2 className="text-xl font-bold">Your requests</h2>
          {cases?.length ? (
            <div className="mt-4 divide-y divide-white/10">
              {cases.map((item) => (
                <article
                  key={item.reference}
                  className="flex flex-wrap justify-between gap-3 py-4"
                >
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-xs text-slate-400">{item.reference}</p>
                  </div>
                  <span className="text-sm text-cyan-200">
                    {item.status.replaceAll('_', ' ')}
                  </span>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-400">
              No assistance requests yet.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
