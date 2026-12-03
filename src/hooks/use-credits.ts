// The signed-in user's daily credit balance. One job: load it (firing the
// lazy daily reset) and accept updated balances from Edge Function
// responses. Shared by the chat home and the portfolio track.

import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth-context';

// Credits state machine:
// - loading  : initial fetch in flight
// - error    : initial fetch failed; badge shows "—"
// - unlimited: owner role or daily_message_limit = 0; badge hidden
// - count    : tracked, value is the remaining credit count
export type CreditsState =
  | { kind: 'loading' }
  | { kind: 'error' }
  | { kind: 'unlimited' }
  | { kind: 'count'; value: number };

export function useCredits() {
  const { user, profile } = useAuth();
  const [credits, setCredits] = useState<CreditsState>({ kind: 'loading' });

  // Calls fn_reset_credits_if_due (RPC) so a new UTC day's reset fires the
  // moment the page loads. Returns null for unlimited (owner role, or
  // daily_message_limit = 0/unset) and an integer otherwise.
  // The owner is never metered: derived, not fetched.
  const isOwner = profile?.role === 'owner';

  useEffect(() => {
    if (!user || isOwner) return;
    let cancelled = false;
    (async () => {
      const { data, error: credErr } = await supabase.rpc('fn_reset_credits_if_due');
      if (cancelled) return;
      if (credErr) {
        setCredits({ kind: 'error' });
        return;
      }
      if (data === null) {
        setCredits({ kind: 'unlimited' });
        return;
      }
      setCredits({ kind: 'count', value: data as number });
    })();
    return () => {
      cancelled = true;
    };
  }, [user, isOwner]);

  // Apply a credits_remaining value from an Edge Function response.
  // undefined = the response didn't carry one (leave the badge alone).
  const applyCreditsFromResponse = useCallback((value: number | null | undefined) => {
    if (value === undefined) return;
    if (value === null) {
      setCredits({ kind: 'unlimited' });
    } else {
      setCredits({ kind: 'count', value });
    }
  }, []);

  const effective: CreditsState = isOwner ? { kind: 'unlimited' } : credits;
  const isOutOfCredits = effective.kind === 'count' && effective.value <= 0;

  return { credits: effective, setCredits, applyCreditsFromResponse, isOutOfCredits };
}
