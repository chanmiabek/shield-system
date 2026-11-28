'use client';
import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  LoaderCircle,
  MapPin,
  ShieldCheck,
  Siren,
} from 'lucide-react';
import { Button, Eyebrow, Panel } from '@/components/ui';

type Submission = {
  reference: string;
  status: string;
  summary: string;
  suggestedSeverity: string | null;
  provider: string;
  persisted: boolean;
  message: string;
};
const categories = [
  'Medical',
  'Fire',
  'Safety & protection',
  'Missing person',
  'Food',
  'Water',
  'Shelter',
  'Transport',
  'Other',
];
const severity = [
  { id: 'LOW', label: 'Low', text: 'Non-urgent support' },
  { id: 'MEDIUM', label: 'Medium', text: 'Needs attention' },
  { id: 'HIGH', label: 'High', text: 'Urgent concern' },
  { id: 'CRITICAL', label: 'Critical', text: 'Immediate danger' },
];
export function HewaHelpForm() {
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'Medical',
    severity: 'MEDIUM',
    location: '',
    contact: '',
    anonymous: false,
    privacyConsent: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<Submission | null>(null);
  function update(key: keyof typeof form, value: string | boolean) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch('/api/emergency', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || 'Could not submit this request.');
      setSubmitted(data as Submission);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }
  if (submitted)
    return (
      <Panel className="mx-auto max-w-2xl p-7 sm:p-10">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-teal-300/15 text-teal-800">
          <CheckCircle2 size={32} />
        </div>
        <p className="mt-6 text-center text-xs font-extrabold tracking-[.17em] text-teal-800 uppercase">
          Request submitted
        </p>
        <h2 className="mt-3 text-center text-3xl font-black text-slate-900">
          Your request has been recorded.
        </h2>
        <p className="mt-3 text-center text-sm leading-7 text-slate-600">
          {submitted.summary}
        </p>
        <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-100 p-5 text-center">
          <p className="text-[10px] font-bold tracking-[.16em] text-slate-500 uppercase">
            Reference number
          </p>
          <p className="mt-2 font-mono text-2xl font-black tracking-wider text-cyan-800">
            {submitted.reference}
          </p>
          <p className="mt-3 text-xs text-slate-500">
            Status: Submitted · AI: {submitted.provider} ·{' '}
            {submitted.persisted
              ? 'Saved to database'
              : 'Demo / database not connected'}
          </p>
        </div>
        <div className="mt-5 rounded-xl border border-amber-300/15 bg-amber-300/[.06] p-4 text-xs leading-6 text-amber-900">
          <b>Important:</b> {submitted.message} If someone is in immediate
          danger, contact local emergency services directly. Do not wait for a
          response from this website.
        </div>
        <div className="mt-6 flex justify-center">
          <Button
            onClick={() => {
              setSubmitted(null);
              setForm({
                title: '',
                description: '',
                category: 'Medical',
                severity: 'MEDIUM',
                location: '',
                contact: '',
                anonymous: false,
                privacyConsent: false,
              });
            }}
          >
            Submit another request
          </Button>
        </div>
      </Panel>
    );
  return (
    <Panel className="overflow-hidden">
      <div className="border-b border-slate-200 bg-gradient-to-r from-teal-400/10 to-transparent p-5 sm:p-7">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-300/15 text-teal-800">
            <HeartHandshake size={23} />
          </span>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Tell us what support is needed
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Share only the information needed to understand your request.
            </p>
          </div>
        </div>
      </div>
      <form onSubmit={submit} className="space-y-5 p-5 sm:p-7">
        <div>
          <label
            className="mb-2 block text-xs font-bold text-slate-600"
            htmlFor="title"
          >
            Request title
          </label>
          <input
            id="title"
            required
            minLength={5}
            maxLength={120}
            value={form.title}
            onChange={(e) => update('title', e.target.value)}
            placeholder="e.g. Request for urgent medical assistance"
            className="field"
          />
        </div>
        <div>
          <label
            className="mb-2 block text-xs font-bold text-slate-600"
            htmlFor="category"
          >
            What kind of help is needed?
          </label>
          <select
            id="category"
            value={form.category}
            onChange={(e) => update('category', e.target.value)}
            className="field"
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label
            className="mb-2 block text-xs font-bold text-slate-600"
            htmlFor="description"
          >
            Describe the situation
          </label>
          <textarea
            id="description"
            required
            minLength={15}
            maxLength={5000}
            rows={5}
            value={form.description}
            onChange={(e) => update('description', e.target.value)}
            placeholder="What happened? Who needs assistance? What support would help? Avoid sharing sensitive identity details unless essential."
            className="field resize-y"
          />
          <p className="mt-1 text-right text-[10px] text-slate-600">
            {form.description.length} / 5,000
          </p>
        </div>
        <div>
          <span className="mb-3 block text-xs font-bold text-slate-600">
            How urgent is the situation?
          </span>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {severity.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => update('severity', s.id)}
                className={`rounded-xl border p-3 text-left transition ${form.severity === s.id ? 'border-teal-300/50 bg-teal-300/10' : 'border-slate-200 bg-white/[.02] hover:bg-slate-50'}`}
              >
                <span
                  className={`block text-sm font-extrabold ${s.id === 'CRITICAL' ? 'text-rose-800' : s.id === 'HIGH' ? 'text-orange-800' : 'text-slate-900'}`}
                >
                  {s.label}
                </span>
                <span className="mt-1 block text-[10px] leading-4 text-slate-500">
                  {s.text}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              className="mb-2 block text-xs font-bold text-slate-600"
              htmlFor="location"
            >
              General location (optional)
            </label>
            <div className="relative">
              <MapPin
                className="absolute top-3.5 left-3 text-slate-500"
                size={15}
              />
              <input
                id="location"
                maxLength={180}
                value={form.location}
                onChange={(e) => update('location', e.target.value)}
                placeholder="Area, camp or nearest landmark"
                className="field pl-9"
              />
            </div>
          </div>
          <div>
            <label
              className="mb-2 block text-xs font-bold text-slate-600"
              htmlFor="contact"
            >
              Safe contact method (optional)
            </label>
            <input
              id="contact"
              maxLength={100}
              value={form.contact}
              onChange={(e) => update('contact', e.target.value)}
              disabled={form.anonymous}
              placeholder="Phone or email"
              className="field disabled:opacity-40"
            />
          </div>
        </div>
        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-white/[.025] p-4">
          <input
            type="checkbox"
            checked={form.anonymous}
            onChange={(e) => update('anonymous', e.target.checked)}
            className="mt-1 h-4 w-4 accent-teal-300"
          />
          <span>
            <b className="block text-sm text-slate-900">
              Submit without contact details
            </b>
            <span className="mt-1 block text-xs leading-5 text-slate-500">
              Your contact field will not be saved. Include no identifying
              details in the description if you want to remain anonymous.
            </span>
          </span>
        </label>
        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-teal-300/15 bg-teal-300/[.04] p-4">
          <input
            type="checkbox"
            required
            checked={form.privacyConsent}
            onChange={(e) => update('privacyConsent', e.target.checked)}
            className="mt-1 h-4 w-4 accent-teal-300"
          />
          <span>
            <b className="block text-sm text-slate-900">
              I understand how this request is handled
            </b>
            <span className="mt-1 block text-xs leading-5 text-slate-500">
              The request details may be processed by the configured AI provider
              to create a summary and may be stored in the connected database
              for review. Do not include unnecessary sensitive information.
            </span>
          </span>
        </label>
        {error && (
          <p
            role="alert"
            className="rounded-lg border border-rose-300/20 bg-rose-300/10 p-3 text-sm text-rose-800"
          >
            {error}
          </p>
        )}
        <div className="rounded-xl border border-amber-300/15 bg-amber-300/[.05] p-4 text-xs leading-5 text-amber-900">
          <div className="flex gap-2">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <p>
              <b>Emergency notice:</b> This form is not an emergency dispatch
              service. For immediate danger or urgent medical needs, contact
              local emergency services or a trusted local response organization
              directly.
            </p>
          </div>
        </div>
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? (
            <>
              <LoaderCircle size={16} className="animate-spin" /> Submitting
              request…
            </>
          ) : (
            <>
              Submit assistance request <ArrowRight size={16} />
            </>
          )}
        </Button>
        <p className="text-center text-[10px] text-slate-600">
          Submitting means you understand this request may require human review.
          Do not submit another person's sensitive information without
          permission.
        </p>
      </form>
    </Panel>
  );
}
