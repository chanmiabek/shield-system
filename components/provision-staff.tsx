'use client';
import { useState } from 'react';
export function ProvisionStaff() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'RESPONDER' | 'ADMIN'>('RESPONDER');

  const [organizationId, setOrganizationId] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      const r = await fetch('/api/admin/provision', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          role,
          organizationId: organizationId || null,
        }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'Provisioning failed');
      setMessage(d.message);
      setEmail('');
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Provisioning failed');
    } finally {
      setBusy(false);
    }
  }
  return (
    <form
      onSubmit={submit}
      className="mt-5 grid gap-3 rounded-xl border border-white/10 bg-black/10 p-4 sm:grid-cols-4"
    >
      <input
        required
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Existing registered email"
        className="rounded-lg border border-white/15 bg-[#091629] p-3 text-sm"
      />
      <select
        value={role}
        onChange={(e) => setRole(e.target.value as 'RESPONDER' | 'ADMIN')}
        className="rounded-lg border border-white/15 bg-[#091629] p-3 text-sm"
      >
        <option value="RESPONDER">Responder</option>
        <option value="ADMIN">Administrator</option>
      </select>
      <input
        value={organizationId}
        onChange={(e) => setOrganizationId(e.target.value)}
        placeholder="Organization UUID (optional)"
        className="rounded-lg border border-white/15 bg-[#091629] p-3 text-sm"
      />
      <button
        disabled={busy}
        className="rounded-lg bg-cyan-300 p-3 text-sm font-bold text-slate-950"
      >
        {busy ? 'Provisioning…' : 'Grant staff role'}
      </button>
      {message && (
        <p role="status" className="text-sm text-cyan-100 sm:col-span-4">
          {message}
        </p>
      )}
    </form>
  );
}
