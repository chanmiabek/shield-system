import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export type AppRole = 'USER' | 'RESPONDER' | 'ADMIN';
export async function getIdentity() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user) return null;
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('id, display_name, role, organization_id, mfa_enrolled')
    .eq('id', user.id)
    .single();
  if (profileError || !profile) return null;
  return {
    user,
    profile: profile as {
      id: string;
      display_name: string | null;
      role: AppRole;
      organization_id: string | null;
      mfa_enrolled: boolean;
    },
  };
}
export async function requireIdentity() {
  const identity = await getIdentity();
  if (!identity) redirect('/auth/login');
  return identity;
}
export async function requireRole(roles: AppRole[]) {
  const identity = await requireIdentity();
  if (!roles.includes(identity.profile.role)) redirect('/dashboard');
  if (identity.profile.role !== 'USER') {
    const supabase = await createClient();
    const [{ data: assurance }, { data: factors }] = await Promise.all([
      supabase.auth.mfa.getAuthenticatorAssuranceLevel(),
      supabase.auth.mfa.listFactors(),
    ]);
    const enrolled = (factors?.totp?.length ?? 0) > 0;
    if (
      !enrolled ||
      (assurance?.nextLevel === 'aal2' && assurance.currentLevel !== 'aal2')
    )
      redirect('/auth/mfa');
  }
  return identity;
}
