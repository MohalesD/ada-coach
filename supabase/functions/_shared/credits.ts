// Credit check + spend for a named user (Phase 0, portfolio track).
// One job: read a user's balance after any due daily reset, and spend one
// credit after a successful model call. Mirrors chat/index.ts and
// sprint-kickoff.ts: the balance comes from the service-role-only
// fn_reset_credits_for_user; null means untracked (owner role, or the
// daily limit is 0/unset), and an RPC failure is logged and treated as
// untracked rather than blocking the PM.

import type { SupabaseClient } from "jsr:@supabase/supabase-js@2";

export async function currentCredits(
  service: SupabaseClient,
  userId: string,
): Promise<number | null> {
  const { data, error } = await service.rpc("fn_reset_credits_for_user", {
    p_user_id: userId,
  });
  if (error) {
    console.error("fn_reset_credits_for_user failed:", error);
    return null;
  }
  return typeof data === "number" ? data : null;
}

export function isExhausted(credits: number | null): boolean {
  return credits !== null && credits <= 0;
}

// Spend one credit. Call only after the model call succeeded. Returns the
// new balance (null when untracked). Best-effort, like chat: a failed write
// is logged and the computed balance is returned.
export async function spendCredit(
  service: SupabaseClient,
  userId: string,
  credits: number | null,
): Promise<number | null> {
  if (credits === null) return null;
  const { data, error } = await service
    .from("user_profiles")
    .update({ credits_remaining: credits - 1 })
    .eq("id", userId)
    .select("credits_remaining")
    .single();
  if (error || !data) {
    console.error("credit decrement failed:", error);
    return credits - 1;
  }
  return data.credits_remaining as number;
}
