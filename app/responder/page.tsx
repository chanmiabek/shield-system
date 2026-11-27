import { SignOut } from '@/components/sign-out';
import { requireRole } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
export const metadata = { title: 'Responder workspace' };

export default async function ResponderPage() {
  const { user, profile } = await requireRole(['RESPONDER', 'ADMIN']);
  const supabase = await createClient();
  let query = supabase
    .from('emergency_requests')
    .select(
      'id,reference,title,description,category,severity,status,location,created_at',
    )
    .order('created_at', { ascending: false })
    .limit(100);

  if (profile.role === 'RESPONDER') {
    query = profile.organization_id
      ? query.or(
          `assigned_to.eq.${user.id},and(assigned_to.is.null,organization_id.eq.${profile.organization_id})`,
        )
      : query.eq('assigned_to', user.id);
  }

  const { data: cases } = await query;

  return (
    <main className="min-h-screen bg-[#091629] px-5 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">
          Responder operations
        </p>
        <div className="flex items-center justify-between gap-4">
          <h1 className="mt-2 text-3xl font-black">Assigned community cases</h1>
          <SignOut />
        </div>
        <p className="mt-2 text-slate-400">
          Individual staff account: {user.email} · MFA required by production
          policy
        </p>
        <div className="mt-8 space-y-3">
          {cases?.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-white/10 bg-[#101f35] p-5"
            >
              <div className="flex flex-wrap justify-between gap-2">
                <h2 className="font-bold">{item.title}</h2>
                <span className="text-xs text-cyan-200">
                  {item.status.replaceAll('_', ' ')}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-300">{item.description}</p>
              <p className="mt-3 text-xs text-slate-500">
                {item.reference} · {item.category} · {item.severity}
              </p>
            </article>
          ))}
        </div>
        {!cases?.length && (
          <p className="mt-6 text-slate-400">
            No cases are currently visible to this account.
          </p>
        )}
      </div>
    </main>
  );
}
