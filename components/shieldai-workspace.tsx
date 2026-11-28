'use client';
import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BadgeCheck,
  Check,
  ChevronDown,
  Clock3,
  ExternalLink,
  FileSearch,
  Globe2,
  History,
  Link2,
  LoaderCircle,
  LockKeyhole,
  MessageSquareText,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { Button, Eyebrow, Panel } from '@/components/ui';

type Kind = 'MESSAGE' | 'JOB' | 'URL';
type Finding = {
  title: string;
  detail: string;
  severity: 'low' | 'medium' | 'high';
};
type Analysis = {
  id: string;
  kind: Kind;
  inputPreview: string;
  riskScore: number;
  riskLevel: 'LOW' | 'GUARDED' | 'ELEVATED' | 'HIGH';
  headline: string;
  summary: string;
  redFlags: Finding[];
  safeActions: string[];
  evidenceNotes: string[];
  verificationNeeded: string[];
  provider: string;
  createdAt: string;
  reputation?: { status: string; message: string };
};
const tabs: {
  id: Kind;
  label: string;
  icon: typeof MessageSquareText;
  hint: string;
  placeholder: string;
}[] = [
  {
    id: 'MESSAGE',
    label: 'Message or email',
    icon: MessageSquareText,
    hint: 'Paste the message, email or social post.',
    placeholder:
      'Paste the full message here. Include the sender details and any unusual requests, but remove personal information such as account numbers or passwords…',
  },
  {
    id: 'JOB',
    label: 'Job offer',
    icon: FileSearch,
    hint: 'Review a recruitment message or job advert.',
    placeholder:
      'Paste the job advert or offer. Include any fee requests, recruiter contact details and application instructions…',
  },
  {
    id: 'URL',
    label: 'Website link',
    icon: Link2,
    hint: 'Review a suspicious web address without opening it.',
    placeholder: 'https://example.com/sign-in',
  },
];
const historyKey = 'communityshield:shieldai-history';

export function ShieldAIWorkspace() {
  const [kind, setKind] = useState<Kind>('MESSAGE');
  const [content, setContent] = useState('');
  const [context, setContext] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<Analysis | null>(null);
  const [history, setHistory] = useState<Analysis[]>([]);
  const [showHistory, setShowHistory] = useState(true);
  const [showDetails, setShowDetails] = useState(false);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  useEffect(() => {
    try {
      setHistory(
        JSON.parse(localStorage.getItem(historyKey) || '[]') as Analysis[],
      );
    } catch {
      setHistory([]);
    }
  }, []);
  const activeTab = tabs.find((t) => t.id === kind)!;
  const riskColor = useMemo(
    () =>
      result?.riskLevel === 'HIGH'
        ? 'text-rose-700'
        : result?.riskLevel === 'ELEVATED'
          ? 'text-orange-800'
          : result?.riskLevel === 'GUARDED'
            ? 'text-amber-800'
            : 'text-emerald-800',
    [result],
  );
  const stats = useMemo(
    () => ({
      total: history.length,
      high: history.filter((item) => item.riskLevel === 'HIGH').length,
      jobs: history.filter((item) => item.kind === 'JOB').length,
      urls: history.filter((item) => item.kind === 'URL').length,
      levels: ['HIGH', 'ELEVATED', 'GUARDED', 'LOW'].map((level) => ({
        level,
        count: history.filter((item) => item.riskLevel === level).length,
      })),
    }),
    [history],
  );

  async function scan() {
    if (content.trim().length < 4) {
      setError('Add the message, offer or web address you want to review.');
      return;
    }
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind,
          content: content.trim(),
          context,
          privacyConsent,
        }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || 'The scan could not be completed.');
      setResult(data as Analysis);
      setHistory((prev) => {
        const next = [data as Analysis, ...prev].slice(0, 12);
        localStorage.setItem(historyKey, JSON.stringify(next));
        return next;
      });
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : 'Something went wrong. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  }
  function clearHistory() {
    setHistory([]);
    localStorage.removeItem(historyKey);
  }
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">
      <div className="mb-9 max-w-3xl">
        <Eyebrow>
          <Sparkles size={13} /> ShieldAI analysis studio
        </Eyebrow>
        <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Pause. Check. <span className="text-blue-800">Stay safer.</span>
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Review a suspicious message, recruitment offer or link. Get
          plain-language warning signs and practical next steps — without
          opening the link.
        </p>
      </div>
      <div className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: 'Scans on this device',
            value: stats.total,
            icon: ScanSearch,
          },
          {
            label: 'High-risk indicators',
            value: stats.high,
            icon: AlertTriangle,
          },
          { label: 'Job offers reviewed', value: stats.jobs, icon: FileSearch },
          { label: 'Links reviewed', value: stats.urls, icon: Globe2 },
        ].map(({ label, value, icon: Icon }) => (
          <Panel key={label} className="flex items-center gap-4 p-4">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-300/10 text-blue-800">
              <Icon size={19} />
            </span>
            <span>
              <span className="block text-2xl font-black text-slate-900">
                {value}
              </span>
              <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {label}
              </span>
            </span>
          </Panel>
        ))}
      </div>
      <Panel className="mb-6 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-extrabold tracking-[.16em] text-blue-800 uppercase">
              Your scan overview
            </p>
            <h2 className="mt-1 text-sm font-extrabold text-slate-900">
              Risk breakdown · local history
            </h2>
          </div>
          <span className="text-[10px] text-slate-500">
            {stats.total} total scans
          </span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          {stats.levels.map(({ level, count }) => (
            <div key={level}>
              <div className="mb-2 flex justify-between text-[10px] font-bold">
                <span
                  className={
                    level === 'HIGH'
                      ? 'text-rose-800'
                      : level === 'ELEVATED'
                        ? 'text-orange-800'
                        : level === 'GUARDED'
                          ? 'text-amber-800'
                          : 'text-emerald-800'
                  }
                >
                  {level}
                </span>
                <span className="text-slate-500">{count}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${level === 'HIGH' ? 'bg-rose-300' : level === 'ELEVATED' ? 'bg-orange-300' : level === 'GUARDED' ? 'bg-amber-300' : 'bg-emerald-300'}`}
                  style={{
                    width: stats.total
                      ? `${(count / stats.total) * 100}%`
                      : '0%',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </Panel>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(300px,.65fr)]">
        <div className="space-y-5">
          <Panel className="overflow-hidden">
            <div className="border-b border-slate-200 px-5 pt-5 sm:px-7">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-extrabold text-slate-900">
                    What would you like to check?
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    When Gemini is enabled, submitted text is sent to Google.
                    URL checks may also send the address to URLhaus when
                    configured. Remove private details first.
                  </p>
                </div>
                <span className="rounded-full border border-blue-300/20 bg-blue-300/10 px-3 py-1.5 text-[10px] font-extrabold tracking-wider text-blue-800">
                  SERVER-SIDE
                </span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setKind(tab.id);
                        setResult(null);
                        setError('');
                      }}
                      className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${kind === tab.id ? 'border-blue-300/40 bg-blue-300/15 text-blue-900' : 'border-slate-200 bg-white/[.03] text-slate-600 hover:bg-white/[.07]'}`}
                    >
                      <Icon size={15} />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="p-5 sm:p-7">
              <p className="mb-3 text-sm text-slate-600">{activeTab.hint}</p>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={kind === 'URL' ? 3 : 8}
                maxLength={12000}
                placeholder={activeTab.placeholder}
                className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm leading-7 text-slate-900 outline-none transition placeholder:text-slate-600 focus:border-blue-300/50 focus:ring-2 focus:ring-blue-300/10"
              />
              <div className="mt-2 flex justify-between text-[11px] text-slate-600">
                <span>
                  {content.length.toLocaleString()} / 12,000 characters
                </span>
                <span>Remove passwords and personal data first</span>
              </div>
              <details className="group mt-5">
                <summary className="flex cursor-pointer list-none items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900">
                  Add optional context{' '}
                  <ChevronDown
                    size={14}
                    className="transition group-open:rotate-180"
                  />
                </summary>
                <textarea
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  rows={2}
                  maxLength={1200}
                  placeholder="Where did you receive it? What made you suspicious?"
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-600 focus:border-blue-300/40"
                />
              </details>
              {error && (
                <div
                  role="alert"
                  className="mt-4 flex gap-2 rounded-xl border border-rose-300/20 bg-rose-300/10 p-3 text-sm text-rose-800"
                >
                  <AlertTriangle size={17} className="mt-0.5 shrink-0" />
                  {error}
                </div>
              )}
              <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-white/[.025] p-3">
                <input
                  type="checkbox"
                  checked={privacyConsent}
                  onChange={(e) => setPrivacyConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-blue-300"
                />
                <span className="text-xs leading-5 text-slate-600">
                  I understand that, when configured, my submitted text may be
                  processed by Google Gemini and a submitted URL may be checked
                  by URLhaus. I have removed passwords and unnecessary personal
                  information.
                </span>
              </label>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-xs text-slate-500">
                  <LockKeyhole size={14} /> Never paste passwords or OTP codes.
                </p>
                <Button
                  onClick={scan}
                  disabled={
                    loading || content.trim().length < 4 || !privacyConsent
                  }
                  className="min-w-40"
                >
                  {loading ? (
                    <>
                      <LoaderCircle size={16} className="animate-spin" />{' '}
                      Reviewing…
                    </>
                  ) : (
                    <>
                      <ScanSearch size={16} /> Analyze content
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Panel>
          {result && (
            <Panel className="overflow-hidden" aria-live="polite">
              <div className="border-b border-slate-200 bg-gradient-to-r from-blue-400/10 to-transparent p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-[10px] font-extrabold tracking-[.16em] text-slate-600 uppercase">
                      Analysis complete{' '}
                      <span className="rounded-full bg-slate-100 px-2 py-1 text-cyan-800">
                        {result.provider === 'gemini'
                          ? 'Gemini AI'
                          : 'Demo mode'}
                      </span>
                    </div>
                    <h2 className="mt-3 text-2xl font-black text-slate-900">
                      {result.headline}
                    </h2>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
                      {result.summary}
                    </p>
                  </div>
                  <div className="grid h-24 w-24 place-items-center rounded-full border-[5px] border-slate-200 bg-slate-50 text-center">
                    <div>
                      <span
                        className={`block text-3xl font-black ${riskColor}`}
                      >
                        {result.riskScore}
                      </span>
                      <span className="text-[9px] font-bold tracking-wider text-slate-500">
                        RISK SCORE
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${result.riskLevel === 'HIGH' ? 'bg-rose-400' : result.riskLevel === 'ELEVATED' ? 'bg-orange-300' : result.riskLevel === 'GUARDED' ? 'bg-amber-300' : 'bg-emerald-300'}`}
                    style={{ width: `${result.riskScore}%` }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-[10px] font-semibold text-slate-500">
                  <span>Lower indicators</span>
                  <span className={riskColor}>
                    {result.riskLevel} · Indicative only
                  </span>
                  <span>More indicators</span>
                </div>
              </div>
              <div className="grid gap-6 p-5 sm:p-7">
                <section>
                  <h3 className="flex items-center gap-2 font-extrabold text-slate-900">
                    <ShieldAlert size={17} className="text-amber-800" /> Warning
                    signs to review{' '}
                    <span className="text-xs font-medium text-slate-500">
                      ({result.redFlags.length})
                    </span>
                  </h3>
                  <div className="mt-3 grid gap-3">
                    {result.redFlags.map((flag, i) => (
                      <div
                        key={`${flag.title}-${i}`}
                        className="rounded-xl border border-slate-200 bg-white/[.025] p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <b className="text-sm text-slate-900">{flag.title}</b>
                          <span
                            className={`rounded-full px-2 py-1 text-[9px] font-extrabold uppercase tracking-wider ${flag.severity === 'high' ? 'bg-rose-300/10 text-rose-800' : flag.severity === 'medium' ? 'bg-amber-300/10 text-amber-800' : 'bg-slate-400/10 text-slate-600'}`}
                          >
                            {flag.severity} indicator
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                          {flag.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
                <section>
                  <h3 className="flex items-center gap-2 font-extrabold text-slate-900">
                    <BadgeCheck size={17} className="text-teal-800" /> Safer
                    next steps
                  </h3>
                  <ol className="mt-3 grid gap-2">
                    {result.safeActions.map((item, i) => (
                      <li
                        key={i}
                        className="flex gap-3 rounded-xl bg-teal-300/[.06] p-3 text-sm leading-6 text-slate-600"
                      >
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal-300/15 text-[11px] font-black text-teal-800">
                          {i + 1}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ol>
                </section>
                <button
                  onClick={() => setShowDetails(!showDetails)}
                  className="flex items-center gap-2 text-xs font-bold text-blue-800 hover:text-slate-900"
                >
                  {showDetails ? 'Hide' : 'Show'} evidence and verification
                  notes{' '}
                  <ChevronDown
                    size={14}
                    className={showDetails ? 'rotate-180' : ''}
                  />
                </button>
                {showDetails && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl bg-slate-100 p-4">
                      <b className="text-xs text-slate-900">What was reviewed</b>
                      <ul className="mt-2 list-disc space-y-2 pl-4 text-xs leading-5 text-slate-600">
                        {result.evidenceNotes.map((x, i) => (
                          <li key={i}>{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl bg-slate-100 p-4">
                      <b className="text-xs text-slate-900">
                        Still needs verification
                      </b>
                      <ul className="mt-2 list-disc space-y-2 pl-4 text-xs leading-5 text-slate-600">
                        {result.verificationNeeded.map((x, i) => (
                          <li key={i}>{x}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
                {result.reputation && (
                  <p className="rounded-xl border border-blue-300/15 bg-blue-300/[.06] p-3 text-xs leading-5 text-blue-900">
                    URL reputation · {result.reputation.message}
                  </p>
                )}
                <div className="rounded-xl border border-amber-300/15 bg-amber-300/[.05] p-4 text-xs leading-5 text-amber-900">
                  <b>Important:</b> This score is an indicative assessment, not
                  a guarantee or a verified fraud finding. A low score does not
                  prove that content is safe.
                </div>
              </div>
            </Panel>
          )}
        </div>
        <aside className="space-y-5">
          <Panel className="p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-extrabold tracking-[.16em] text-blue-800 uppercase">
                  Your recent scans
                </p>
                <h2 className="mt-1 text-lg font-extrabold text-slate-900">
                  Analysis history
                </h2>
              </div>
              <History className="text-slate-500" size={19} />
            </div>
            <div className="mt-5 space-y-3">
              {history.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center">
                  <Clock3 className="mx-auto text-slate-600" size={22} />
                  <p className="mt-3 text-sm font-bold text-slate-600">
                    Nothing scanned yet
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Your recent scans will appear here on this device.
                  </p>
                </div>
              ) : (
                history.slice(0, 5).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setResult(item);
                      setKind(item.kind);
                      setContent(item.inputPreview);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="flex w-full items-start gap-3 rounded-xl border border-slate-200 bg-white/[.025] p-3 text-left transition hover:border-blue-300/25 hover:bg-slate-50"
                  >
                    <span className="mt-0.5 rounded-lg bg-blue-300/10 p-2 text-blue-800">
                      {item.kind === 'URL' ? (
                        <Globe2 size={15} />
                      ) : item.kind === 'JOB' ? (
                        <FileSearch size={15} />
                      ) : (
                        <MessageSquareText size={15} />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-bold text-slate-700">
                        {item.inputPreview}
                      </span>
                      <span className="mt-1 block text-[10px] text-slate-500">
                        {item.kind} ·{' '}
                        {new Date(item.createdAt).toLocaleString()}
                      </span>
                    </span>
                    <span
                      className={`text-xs font-black ${item.riskLevel === 'HIGH' ? 'text-rose-700' : item.riskLevel === 'ELEVATED' ? 'text-orange-800' : 'text-emerald-800'}`}
                    >
                      {item.riskScore}
                    </span>
                  </button>
                ))
              )}
            </div>
            {history.length > 0 && (
              <button
                onClick={clearHistory}
                className="mt-4 flex items-center gap-2 text-[11px] font-bold text-slate-500 hover:text-rose-800"
              >
                <Trash2 size={13} /> Clear local history
              </button>
            )}
            <p className="mt-4 border-t border-slate-200 pt-4 text-[10px] leading-5 text-slate-600">
              History is stored in this browser only. Server-side database
              history requires Supabase configuration.
            </p>
          </Panel>
          <Panel className="p-5 sm:p-6">
            <div className="flex items-center gap-2 text-cyan-800">
              <LockKeyhole size={18} />
              <h3 className="text-sm font-extrabold text-slate-900">Scan safely</h3>
            </div>
            <ul className="mt-4 space-y-3 text-xs leading-5 text-slate-600">
              <li className="flex gap-2">
                <Check size={14} className="mt-0.5 shrink-0 text-teal-800" /> Do
                not open a suspicious link to test it.
              </li>
              <li className="flex gap-2">
                <Check size={14} className="mt-0.5 shrink-0 text-teal-800" />{' '}
                Remove passwords, account numbers and private identifiers before
                pasting.
              </li>
              <li className="flex gap-2">
                <Check size={14} className="mt-0.5 shrink-0 text-teal-800" />{' '}
                Verify job offers through an independently found employer
                contact.
              </li>
              <li className="flex gap-2">
                <Check size={14} className="mt-0.5 shrink-0 text-teal-800" /> A
                clean scan is not a guarantee of safety.
              </li>
            </ul>
            <a
              href="/resources"
              className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold text-cyan-800 hover:text-slate-900"
            >
              Open safety guides <ExternalLink size={13} />
            </a>
          </Panel>
        </aside>
      </div>
    </div>
  );
}
