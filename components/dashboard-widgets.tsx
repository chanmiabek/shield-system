import type { LucideIcon } from 'lucide-react';

const statusStyles: Record<string, string> = {
  SUBMITTED: 'border-sky-300/20 bg-sky-300/10 text-sky-800',
  UNDER_REVIEW: 'border-amber-300/20 bg-amber-300/10 text-amber-800',
  VERIFIED: 'border-teal-300/20 bg-teal-300/10 text-teal-800',
  ASSIGNED: 'border-violet-300/20 bg-violet-300/10 text-violet-800',
  IN_PROGRESS: 'border-blue-300/20 bg-blue-300/10 text-blue-800',
  RESOLVED: 'border-emerald-300/20 bg-emerald-300/10 text-emerald-800',
  CLOSED: 'border-slate-300/20 bg-slate-300/10 text-slate-600',
};

export function MetricCard({
  label,
  value,
  detail,
  icon: Icon,
}: {
  label: string;
  value: number | string;
  detail: string;
  icon: LucideIcon;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-600">{label}</p>
          <p className="mt-3 text-3xl font-black tracking-tight text-slate-900">
            {value}
          </p>
          <p className="mt-1 text-xs text-slate-500">{detail}</p>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-300/10 text-cyan-800">
          <Icon size={19} aria-hidden="true" />
        </span>
      </div>
    </section>
  );
}

export function CaseStatus({ status }: { status: string }) {
  const label = status.replaceAll('_', ' ').toLowerCase();
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-bold capitalize ${
        statusStyles[status] ??
        'border-slate-200 bg-slate-100 text-slate-600'
      }`}
    >
      {label}
    </span>
  );
}
