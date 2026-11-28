'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Activity, CircleAlert, RefreshCw } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

type ConnectionState = 'connecting' | 'live' | 'reconnecting' | 'unavailable';
type RealtimeStatus = 'SUBSCRIBED' | 'CHANNEL_ERROR' | 'TIMED_OUT' | 'CLOSED';

export function CaseLiveRefresh({ scope }: { scope: string }) {
  const router = useRouter();
  const canConnect = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
  const [state, setState] = useState<ConnectionState>(
    canConnect ? 'connecting' : 'unavailable',
  );

  useEffect(() => {
    if (!canConnect) return;
    const client = createClient();
    let active = true;
    let refreshTimer: ReturnType<typeof setTimeout> | undefined;

    const channel = client
      .channel(`dashboard-cases-${scope}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'emergency_requests',
        },
        () => {
          if (refreshTimer) clearTimeout(refreshTimer);
          refreshTimer = setTimeout(() => {
            if (active) router.refresh();
          }, 150);
        },
      )
      .subscribe((status: RealtimeStatus) => {
        if (!active) return;
        if (status === 'SUBSCRIBED') setState('live');
        else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          setState('reconnecting');
        } else if (status === 'CLOSED') {
          setState('unavailable');
        }
      });

    return () => {
      active = false;
      if (refreshTimer) clearTimeout(refreshTimer);
      void client.removeChannel(channel);
    };
  }, [canConnect, router, scope]);

  const labels: Record<ConnectionState, string> = {
    connecting: 'Connecting to live updates',
    live: 'Live case updates on',
    reconnecting: 'Live updates reconnecting',
    unavailable: 'Live updates unavailable',
  };
  const Icon =
    state === 'live'
      ? Activity
      : state === 'connecting'
        ? RefreshCw
        : CircleAlert;

  return (
    <p
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${
        state === 'live'
          ? 'border-emerald-300/20 bg-emerald-300/[.07] text-emerald-800'
          : 'border-amber-300/20 bg-amber-300/[.07] text-amber-900'
      }`}
    >
      <Icon
        size={14}
        aria-hidden="true"
        className={state === 'connecting' ? 'animate-spin' : undefined}
      />
      {labels[state]}
    </p>
  );
}
