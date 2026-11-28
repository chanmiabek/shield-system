import { redirect } from 'next/navigation';
import { ArrowUpRight, ClipboardList, Clock3, Plus, ShieldCheck } from 'lucide-react';
import { CaseLiveRefresh } from '@/components/case-live-refresh';
import { DashboardShell } from '@/components/dashboard-shell';
import { CaseStatus, MetricCard } from '@/components/dashboard-widgets';
import { Button, Panel } from '@/components/ui';
import { getIdentity } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';

export const metadata = { title: 'My Shield dashboard' };
export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const identity = await getIdentity();
  if (!identity) redirect('/auth/login');

  const role = identity.profile.role;
  if (role === 'ADMIN') redirect('/admin');
  if (role === 'RESPONDER') redirect('/responder');

  const supabase = await createClient();
  const { data: cases, error } = await supabase
    .from('emergency_requests')
    .select('reference,title,status,created_at')
    .eq('user_id', identity.user.id)
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) {
    console.error('User dashboard case query failed:', error.code);
    throw new Error('Your requests could not be securely loaded. Please try again.');
  }

  const requests = cases ?? [];
  const openCount = requests.filter(
    (item) => item.status !== 'RESOLVED' && item.status !== 'CLOSED',
  ).length;
  const mostRecent = requests[0]?.created_at
    ? new Date(requests[0].created_at).toLocaleDateString()
    : 'No requests yet';

  return (
    <DashboardShell
      role="USER"
      activeHref="/dashboard"
      name={identity.profile.display_name || 'Community member'}
      email={identity.user.email || 'Signed-in account'}
      title="Your assistance overview"
      description="Track your requests and find the next step when you need support."
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <CaseLiveRefresh scope={`user-${identity.user.id}`} />
        <Link href="/hewahelp">
          <Button>
            <Plus size={16} /> New assistance request
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <MetricCard
          label="Requests submitted"
          value={requests.length}
          detail="Most recent 50 requests"
          icon={ClipboardList}
        />
        <MetricCard
          label="In progress"
          value={openCount}
          detail="Awaiting review or follow-up"
          icon={Clock3}
        />
        <MetricCard
          label="Most recent request"
          value={mostRecent}
          detail="Only visible to you and authorized staff"
          icon={ShieldCheck}
        />
      </div>

      <Panel className="mt-5 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
          <div>
            <h2 className="font-bold text-slate-900">Your requests</h2>
            <p className="mt-1 text-xs text-slate-500">
              Personal request details are not shown on this list.
            </p>
          </div>
          <Link
            href="/hewahelp"
            className="inline-flex items-center gap-1 text-xs font-bold text-cyan-800 hover:text-slate-900"
          >
            HewaHelp <ArrowUpRight size={14} />
          </Link>
        </div>
        {requests.length ? (
          <div className="divide-y divide-slate-200">
            {requests.map((item) => (
              <article
                key={item.reference}
                className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-6"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-900">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.reference} · {new Date(item.created_at).toLocaleDateString()}
                  </p>
                </div>
                <CaseStatus status={item.status} />
              </article>
            ))}
          </div>
        ) : (
          <div className="px-6 py-12 text-center">
            <ClipboardList
              className="mx-auto text-slate-600"
              size={28}
              aria-hidden="true"
            />
            <h3 className="mt-3 font-semibold text-slate-700">
              No requests yet
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              If you need support, HewaHelp can guide you through a request.
            </p>
          </div>
        )}
      </Panel>
    </DashboardShell>
  );
}
