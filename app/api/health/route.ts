import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Liveness only: deliberately does not reveal secrets, database topology or configuration.
export async function GET() {
  return NextResponse.json(
    {
      status: 'ok',
      service: 'shield-system',
      timestamp: new Date().toISOString(),
    },
    { status: 200, headers: { 'Cache-Control': 'no-store' } },
  );
}
