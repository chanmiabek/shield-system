import { NextRequest, NextResponse } from 'next/server';
import { createClient as createSupabaseAdmin } from '@supabase/supabase-js';
import { getIdentity } from '@/lib/auth';
import { createClient as createSupabaseServer } from '@/lib/supabase/server';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email().max(254),
  role: z.enum(['RESPONDER', 'ADMIN']),
  organizationId: z.string().uuid().nullable().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const actor = await getIdentity();
    if (!actor) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (actor.profile.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const supabaseAuth = await createSupabaseServer();
    const [{ data: assurance }, { data: factors }] = await Promise.all([
      supabaseAuth.auth.mfa.getAuthenticatorAssuranceLevel(),
      supabaseAuth.auth.mfa.listFactors(),
    ]);
    if (
      !factors?.totp?.length ||
      (assurance?.nextLevel === 'aal2' && assurance.currentLevel !== 'aal2')
    ) {
      return NextResponse.json(
        { error: 'Administrator MFA is required.' },
        { status: 403 },
      );
    }

    const parsed = schema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid provisioning request.' },
        { status: 400 },
      );
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !serviceKey) {
      return NextResponse.json(
        { error: 'Secure provisioning is not configured.' },
        { status: 503 },
      );
    }

    const admin = createSupabaseAdmin(url, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const {
      data: { users },
      error: lookupError,
    } = await admin.auth.admin.listUsers({ page: 1, perPage: 1000 });
    if (lookupError) throw lookupError;

    const target = users.find(
      (user) => user.email?.toLowerCase() === parsed.data.email.toLowerCase(),
    );
    if (!target) {
      return NextResponse.json(
        {
          error:
            'User not found. Ask them to register and confirm their email first.',
        },
        { status: 404 },
      );
    }

    if (target.id === actor.user.id && parsed.data.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'You cannot remove your own administrator role here.' },
        { status: 400 },
      );
    }

    const { error } = await admin
      .from('profiles')
      .update({
        role: parsed.data.role,
        organization_id: parsed.data.organizationId ?? null,
      })
      .eq('id', target.id);
    if (error) throw error;

    await admin.from('audit_events').insert({
      actor_id: actor.user.id,
      action: 'STAFF_ROLE_PROVISIONED',
      target_user_id: target.id,
      metadata: {
        role: parsed.data.role,
        organization_id: parsed.data.organizationId ?? null,
      },
    });

    return NextResponse.json({
      ok: true,
      message: `${parsed.data.email} provisioned as ${parsed.data.role}.`,
    });
  } catch (error) {
    console.error(
      'Staff provisioning failed:',
      error instanceof Error ? error.message : 'unknown',
    );
    return NextResponse.json(
      { error: 'Provisioning failed.' },
      { status: 500 },
    );
  }
}
