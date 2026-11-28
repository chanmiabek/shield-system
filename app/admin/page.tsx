import { AlertTriangle, ClipboardList, Users, Activity } from 'lucide-react';
import Image from 'next/image';
import { CaseLiveRefresh } from '@/components/case-live-refresh';
import { DashboardShell } from '@/components/dashboard-shell';
import { CaseStatus, MetricCard } from '@/components/dashboard-widgets';
import { ProvisionStaff } from '@/components/provision-staff';
import { Panel } from '@/components/ui';
import { requireRole } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';

export const metadata = { title: 'Administrator console' };
export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const { user, profile } = await requireRole(['ADMIN']);
  const supabase = await createClient();
  const [
    { data: profiles, error: profilesError },
    { data: cases, error: casesError },
  ] = await Promise.all([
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

  if (profilesError) {
    console.error('Administrator profile query failed:', profilesError.code);
    throw new Error('The account directory could not be securely loaded.');
  }
  if (casesError) {
    console.error('Administrator case query failed:', casesError.code);
    throw new Error('Cases could not be securely loaded. Please try again.');
  }

  const accounts = profiles ?? [];
  const recentCases = cases ?? [];
  const activeCount = recentCases.filter(
    (item) => item.status !== 'RESOLVED' && item.status !== 'CLOSED',
  ).length;
  const criticalCount = recentCases.filter(
    (item) => item.severity === 'CRITICAL',
  ).length;

  return (
    <DashboardShell
      role="ADMIN"
      activeHref="/admin"
      name={profile.display_name || 'Administrator'}
      email={user.email || 'Administrator account'}
      title="Operations overview"
      description="Manage staff access and review organization-wide case activity. Role changes are recorded and require administrator MFA."
    >
      <div className="mb-5">
        <CaseLiveRefresh scope={`admin-${user.id}`} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Accounts"
          value={accounts.length}
          detail="Latest 200 registered profiles"
          icon={Users}
        />
        <MetricCard
          label="Recent cases"
          value={recentCases.length}
          detail="Latest 200 community requests"
          icon={ClipboardList}
        />
        <MetricCard
          label="Open cases"
          value={activeCount}
          detail="Awaiting review or resolution"
          icon={Activity}
        />
        <MetricCard
          label="Critical severity"
          value={criticalCount}
          detail="Human review required"
          icon={AlertTriangle}
        />
      </div>

      <Panel className="mt-5 overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4 sm:px-6">
          <h2 className="font-bold text-slate-900">Staff access</h2>
          <p className="mt-1 text-xs text-slate-500">
            Only confirmed accounts can be provisioned. Changes are audit logged.
          </p>
        </div>
        <div className="p-5 sm:px-6">
          <div className="mb-5 flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <Image
              src="/images/admin.jpg"
              alt="Illustrative profile photo example, not an actual staff member"
              width={56}
              height={56}
              className="h-14 w-14 rounded-full object-cover"
            />
            <p className="max-w-xl text-xs leading-5 text-slate-600">
              Profile-photo example only. Staff identities are represented by
              their verified account details below; this image is not an
              actual team member.
            </p>
          </div>
          <ProvisionStaff />
          <div className="mt-5 divide-y divide-slate-200">
            {accounts.map((account) => (
              <div
                key={account.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    {account.display_name || 'Unnamed account'}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Joined {new Date(account.created_at).toLocaleDateString()}
                  </p>
                </div>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-600">
                  {account.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Panel>

      <Panel className="mt-5 overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
          <div>
            <h2 className="font-bold text-slate-900">Recent case activity</h2>
            <p className="mt-1 text-xs text-slate-500">
              Sensitive descriptions and contact details are intentionally omitted.
            </p>
          </div>
        </div>
        {recentCases.length ? (
          <div className="divide-y divide-slate-200">
            {recentCases.map((item) => (
              <article
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-700">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.reference} · {item.severity} ·{' '}
                    {new Date(item.created_at).toLocaleDateString()}
                  </p>
                </div>
                <CaseStatus status={item.status} />
              </article>
            ))}
          </div>
        ) : (
          <p className="px-6 py-10 text-center text-sm text-slate-500">
            No case activity to show.
          </p>
        )}
      </Panel>
    </DashboardShell>
  );
}
