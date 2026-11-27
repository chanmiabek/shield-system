import { redirect } from 'next/navigation';
import { getIdentity } from '@/lib/auth';
import { MfaSetup } from '@/components/mfa-setup';
export default async function MfaPage() {
  const identity = await getIdentity();
  if (!identity) redirect('/auth/login');
  if (identity.profile.role === 'USER') redirect('/dashboard');
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#091629] px-5 py-12">
      <MfaSetup />
    </main>
  );
}
