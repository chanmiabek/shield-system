import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import type { NextRequest } from 'next/server';
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const next = searchParams.get('next') ?? '/dashboard';
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) {
      return NextResponse.redirect(
        new URL('/auth/login?error=callback', origin),
      );
    }
  }
  const requestedDestination = new URL(next, origin);
  const destination =
    next.startsWith('/') && requestedDestination.origin === origin
      ? requestedDestination
      : new URL('/dashboard', origin);
  return NextResponse.redirect(destination);
}
