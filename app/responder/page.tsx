import { AlertTriangle, ClipboardList, Clock3, ShieldCheck } from 'lucide-react';
import { CaseLiveRefresh } from '@/components/case-live-refresh';
import { DashboardShell } from '@/components/dashboard-shell';
import { CaseStatus, MetricCard } from '@/components/dashboard-widgets';
import { Panel } from '@/components/ui';
import { requireRole } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';

export const metadata = { title: 'Responder workspace' };
export const dynamic = 'force-dynamic';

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

  const { data: cases, error } = await query;
  if (error) {
    console.error('Responder case query failed:', error.code);
    throw new Error('Cases could not be securely loaded. Please try again.');
  }

  const visibleCases = cases ?? [];
  const activeCount = visibleCases.filter(
    (item) => item.status === 'IN_PROGRESS' || item.status === 'ASSIGNED',
  ).length;
  const criticalCount = visibleCases.filter(
    (item) => item.severity === 'CRITICAL',
  ).length;

  return (
    <DashboardShell
      role={profile.role}
      activeHref="/responder"
      name={profile.display_name || 'Staff member'}
      email={user.email || 'Staff account'}
      title="Community case workspace"
      description="Review cases visible to your staff role and organization. Immediate emergencies require local response channels."
    >
      <div className="mb-5">
        <CaseLiveRefresh scope={`staff-${user.id}`} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <MetricCard
          label="Visible cases"
          value={visibleCases.length}
          detail="Latest cases allowed by your role"
          icon={ClipboardList}
        />
        <MetricCard
          label="Assigned or active"
          value={activeCount}
          detail="Cases needing staff follow-up"
          icon={Clock3}
        />
        <MetricCard
          label="Critical severity"
          value={criticalCount}
          detail="Human review is required"
          icon={AlertTriangle}
        />
      </div>

      <Panel className="mt-5 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
          <div>
            <h2 className="font-bold text-slate-900">Case queue</h2>
            <p className="mt-1 text-xs text-slate-500">
              Case details are restricted by database row-level security.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 text-xs text-slate-600">
            <ShieldCheck size={14} className="text-teal-800" />
            Protected workspace
          </span>
        </div>
        {visibleCases.length ? (
          <div className="divide-y divide-slate-200">
            {visibleCases.map((item) => (
              <article key={item.id} className="px-5 py-5 sm:px-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.reference} · {item.category} · {item.severity}
                    </p>
                  </div>
                  <CaseStatus status={item.status} />
                </div>
                <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
                {item.location && (
                  <p className="mt-2 text-xs text-slate-500">
                    Shared location: {item.location}
                  </p>
                )}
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
              No visible cases
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              New cases will appear here when they match your access scope.
            </p>
          </div>
        )}
      </Panel>
    </DashboardShell>
  );
}
