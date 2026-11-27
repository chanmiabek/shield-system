'use client';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
export function SignOut() {
  const router = useRouter();
  return (
    <button
      onClick={async () => {
        const supabase = createClient();
        await supabase.auth.signOut();
        router.replace('/auth/login');
        router.refresh();
      }}
      className="rounded-lg border border-white/15 px-4 py-2 text-sm font-bold text-slate-200 hover:bg-white/5"
    >
      Sign out
    </button>
  );
}
