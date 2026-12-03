// Daily credit balance pill (moved out of Index so every signed-in surface,
// the portfolio track included, shows the same balance the same way).

import { cn } from '@/lib/utils';
import type { CreditsState } from '@/hooks/use-credits';

export default function CreditsBadge({ state }: { state: CreditsState }) {
  // Hide entirely for owner / unlimited / loading. Loading is invisible (not
  // a flash of text) so the layout doesn't jump when credits resolve.
  if (state.kind === 'unlimited' || state.kind === 'loading') return null;

  const isError = state.kind === 'error';
  const value = isError ? null : state.value;

  // Tone — cerulean by default, gold when low, muted when zero.
  const tone = isError
    ? 'border-[#B8853A]/30 bg-background text-muted-foreground'
    : value === 0
      ? 'border-muted-foreground/30 bg-muted/40 text-muted-foreground line-through'
      : value !== null && value <= 3
        ? 'border-[#B8853A]/60 bg-[#B8853A]/10 text-[#B8853A]'
        : 'border-[#B8853A]/60 bg-[#B8853A]/10 text-[#8B6324]';

  const label = isError ? '— credits' : `${value} credits`;

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider',
        tone
      )}
      aria-label={`${value ?? '—'} credits remaining`}
    >
      {label}
    </span>
  );
}
