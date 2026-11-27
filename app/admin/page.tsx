import { SignOut } from '@/components/sign-out';
import { ProvisionStaff } from '@/components/provision-staff';
import { requireRole } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
export const metadata = { title: 'Administrator console' };
export default async function AdminPage() {
  await requireRole(['ADMIN']);
  const supabase = await createClient();
  const [{ data: profiles }, { data: cases }] = await Promise.all([
    supabase
      .from('profiles')
      .select('id,display_name,role,created_at')
      .order('created_at', { ascending: false })
      .limit(200),
    supabase
      .from('emergency_requests')
      .select('id,reference,title,status,severity,created_at')
      .order('created_at', { ascending: false })
      .limit(200),
  ]);
  return (
    <main className="min-h-screen bg-[#091629] px-5 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">
          Administrator console
        </p>
        <div className="flex items-center justify-between gap-4">
          <h1 className="mt-2 text-3xl font-black">System administration</h1>
          <SignOut />
        </div>
        <p className="mt-2 text-slate-400">
          User directory and organization-wide case oversight. Privilege changes
          are performed only through trusted provisioning.
        </p>
        <section className="mt-8 rounded-2xl border border-white/10 bg-[#101f35] p-6">
          <h2 className="text-xl font-bold">User accounts</h2>
          <ProvisionStaff />
          <div className="mt-4 divide-y divide-white/10">
            {profiles?.map((p) => (
              <div
                key={p.id}
                className="flex flex-wrap justify-between gap-2 py-3"
              >
                <span>{p.display_name || 'Unnamed account'}</span>
                <span className="text-xs font-bold text-cyan-200">
                  {p.role}
                </span>
              </div>
            ))}
          </div>
        </section>
        <section className="mt-8 rounded-2xl border border-white/10 bg-[#101f35] p-6">
          <h2 className="text-xl font-bold">Recent assistance cases</h2>
          <div className="mt-4 divide-y divide-white/10">
            {cases?.map((c) => (
              <div
                key={c.id}
                className="flex flex-wrap justify-between gap-2 py-3"
              >
                <span>
                  {c.title}{' '}
                  <small className="text-slate-500">{c.reference}</small>
                </span>
                <span className="text-xs text-cyan-200">
                  {c.status.replaceAll('_', ' ')} · {c.severity}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
