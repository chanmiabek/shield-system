'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
export function MfaSetup() {
  const [factorId, setFactorId] = useState('');
  const [qr, setQr] = useState('');
  const [secret, setSecret] = useState('');
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  async function enroll() {
    setBusy(true);
    setMessage('');
    try {
      const { data, error } = await createClient().auth.mfa.enroll({
        factorType: 'totp',
        friendlyName: 'Shield System staff MFA',
      });
      if (error) throw error;
      setFactorId(data.id);
      setQr(data.totp.qr_code);
      setSecret(data.totp.secret);
    } catch (e) {
      setMessage(
        e instanceof Error ? e.message : 'Could not start MFA enrollment.',
      );
    } finally {
      setBusy(false);
    }
  }
  async function verify(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const c = await createClient().auth.mfa.challenge({ factorId });
      if (c.error) throw c.error;
      const v = await createClient().auth.mfa.verify({
        factorId,
        challengeId: c.data.id,
        code,
      });
      if (v.error) throw v.error;
      setMessage('MFA verified. Staff access is now protected.');
      router.replace('/dashboard');
      router.refresh();
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Verification failed.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#101f35] p-7 text-white">
      <h1 className="text-2xl font-black">Staff multi-factor authentication</h1>
      <p className="mt-2 text-sm text-slate-400">
        Administrator and responder accounts must enroll an authenticator app
        and verify a one-time code before accessing case data.
      </p>
      {!factorId ? (
        <button
          disabled={busy}
          onClick={enroll}
          className="mt-6 rounded-lg bg-cyan-300 px-4 py-3 font-bold text-slate-950"
        >
          Set up authenticator
        </button>
      ) : (
        <form onSubmit={verify} className="mt-5 space-y-4">
          <p className="text-sm">
            Scan this QR code in your authenticator app, or enter the setup key
            manually.
          </p>
          {qr && (
            <div className="rounded-lg bg-white p-3">
              <img
                alt="Authenticator setup QR code"
                src={qr}
                className="mx-auto h-48 w-48"
              />
            </div>
          )}
          <code className="block break-all rounded bg-black/20 p-3 text-xs">
            {secret}
          </code>
          <label className="block text-sm">
            6-digit verification code
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              inputMode="numeric"
              pattern="[0-9]{6}"
              minLength={6}
              maxLength={6}
              required
              className="mt-2 w-full rounded-lg border border-white/15 bg-[#091629] p-3"
            />
          </label>
          <button
            disabled={busy}
            className="w-full rounded-lg bg-cyan-300 p-3 font-bold text-slate-950"
          >
            Verify and enable MFA
          </button>
        </form>
      )}
      {message && (
        <p role="status" className="mt-4 text-sm text-cyan-100">
          {message}
        </p>
      )}
    </section>
  );
}
