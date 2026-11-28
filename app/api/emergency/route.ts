import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';
import { emergencyInputSchema } from '@/lib/schemas';
import { classifyEmergency } from '@/lib/emergency';
import { createClient } from '@/lib/supabase/server';
import { rateLimit } from '@/lib/rate-limit';
export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { error: 'Sign in to submit and track an assistance request.' },
      { status: 401 },
    );
  }

  const length = Number(request.headers.get('content-length') || 0);
  if (length > 8000) {
    return NextResponse.json(
      { error: 'The submitted request is too large.' },
      { status: 413 },
    );
  }

  const limit = await rateLimit(`emergency:${user.id}`, 5, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many submissions. Please wait before trying again.' },
      { status: 429 },
    );
  }

  const parsed = emergencyInputSchema.safeParse(
    await request.json().catch(() => null),
  );
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Check the form fields.' },
      { status: 400 },
    );
  }

  const data = parsed.data;
  let classification;
  try {
    classification = await classifyEmergency(
      data.title,
      data.description,
      data.category,
    );
  } catch (error) {
    console.error(
      'Emergency AI classification unavailable:',
      error instanceof Error ? error.name : 'unknown error',
    );
    classification = {
      summary:
        'Your request was received for human review. AI classification was unavailable.',
      suggestedSeverity: null,
      provider: 'unavailable',
    };
  }

  const reference = `HW-${new Date().getFullYear()}-${randomUUID().slice(0, 8).toUpperCase()}`;
  const { data: profile } = await supabase
    .from('profiles')
    .select('organization_id')
    .eq('id', user.id)
    .single();

  const { error } = await supabase.from('emergency_requests').insert({
    reference,
    user_id: user.id,
    organization_id: profile?.organization_id ?? null,
    title: data.title,
    description: data.description,
    category: data.category,
    severity: data.severity,
    suggested_severity: classification.suggestedSeverity,
    location: data.location || null,
    contact: data.anonymous ? null : data.contact || null,
    anonymous: data.anonymous,
    ai_summary: classification.summary,
  });

  if (error) {
    console.error('Emergency persistence failed:', error.code);
    return NextResponse.json(
      { error: 'The request could not be securely saved. Please try again.' },
      { status: 503 },
    );
  }

  return NextResponse.json(
    {
      reference,
      status: 'SUBMITTED',
      summary: classification.summary,
      suggestedSeverity: classification.suggestedSeverity,
      provider: classification.provider,
      persisted: true,
      message:
        'Your request is saved to your account. This does not contact emergency services or dispatch responders.',
    },
    { status: 201 },
  );
}
