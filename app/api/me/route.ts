import { NextResponse } from 'next/server';
import { getIdentity } from '@/lib/auth';
export async function GET() {
  const identity = await getIdentity();
  if (!identity)
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json({
    id: identity.user.id,
    email: identity.user.email,
    role: identity.profile.role,
  });
}
