import { NextRequest, NextResponse } from 'next/server';
import { analysisInputSchema } from '@/lib/schemas';
import { analyzeContent, assessUrlSyntax } from '@/lib/analysis';
import { prisma } from '@/lib/prisma';
import { rateLimit } from '@/lib/rate-limit';
import { createClient } from '@/lib/supabase/server';
import { checkUrlReputation, type UrlReputation } from '@/lib/url-reputation';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user)
    return NextResponse.json(
      { error: 'Sign in to use ShieldAI.' },
      { status: 401 },
    );
  const length = Number(request.headers.get('content-length') || 0);
  if (length > 16000)
    return NextResponse.json(
      { error: 'The submitted content is too large.' },
      { status: 413 },
    );
  const limit = await rateLimit(`analyze:${user.id}`);
  if (!limit.allowed)
    return NextResponse.json(
      { error: 'Too many scans. Please wait a few minutes and try again.' },
      { status: 429 },
    );
  const parsed = analysisInputSchema.safeParse(
    await request.json().catch(() => null),
  );
  if (!parsed.success)
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Invalid input.' },
      { status: 400 },
    );
  const input = parsed.data;
  let reputation: UrlReputation | undefined;
  if (input.kind === 'URL') {
    const syntax = assessUrlSyntax(input.content);
    if (!syntax.valid) {
      return NextResponse.json({ error: syntax.note }, { status: 400 });
    }
    if (!syntax.normalized) {
      return NextResponse.json(
        { error: 'The submitted address could not be normalized.' },
        { status: 400 },
      );
    }
    reputation = await checkUrlReputation(syntax.normalized);
  }
  try {
    const { result, provider } = await analyzeContent(input);
    if (reputation?.status === 'ok' || reputation?.status === 'listed') {
      result.redFlags.unshift({
        title: 'URL reputation match',
        detail: reputation.message,
        severity: 'high',
      });
      result.riskScore = Math.max(result.riskScore, 75);
      result.riskLevel = 'HIGH';
    }
    if (reputation) result.evidenceNotes.push(reputation.message);
    const record = {
      id: `local-${Date.now()}`,
      kind: input.kind,
      inputPreview: input.content.slice(0, 500),
      ...result,
      provider,
      createdAt: new Date().toISOString(),
      reputation,
    };
    if (process.env.DATABASE_URL) {
      try {
        await prisma.analysis.create({
          data: {
            kind: input.kind,
            inputPreview: input.content.slice(0, 500),
            riskScore: result.riskScore,
            riskLevel: result.riskLevel,
            summary: result.summary,
            redFlags: result.redFlags,
            recommended: result.safeActions,
            evidence: result.evidenceNotes,
            provider,
          },
        });
      } catch (error) {
        console.error('Analysis persistence skipped:', error);
      }
    }
    return NextResponse.json(record);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Analysis failed.' },
      { status: 503 },
    );
  }
}
