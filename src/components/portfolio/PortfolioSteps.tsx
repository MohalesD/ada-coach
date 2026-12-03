// Step indicator for the portfolio track. One job: show where the PM is in
// About you → Ideas → Pick → Build → Plan, so the dashboard's cards stop
// appearing and vanishing without explanation.

import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export const PORTFOLIO_STEPS = ['About you', 'Ideas', 'Pick one', 'Build it', 'Plan & share'];

export function portfolioStepIndex(state: {
  grounded: boolean;
  hasIdeas: boolean;
  chosen: boolean;
  complete: boolean;
}): number {
  if (!state.grounded) return 0;
  if (!state.hasIdeas) return 1;
  if (!state.chosen) return 2;
  if (!state.complete) return 3;
  return 4;
}

export default function PortfolioSteps({ current }: { current: number }) {
  return (
    <nav aria-label="Portfolio progress" className="overflow-x-auto scrollbar-none">
      <ol className="flex min-w-max items-center gap-1.5">
        {PORTFOLIO_STEPS.map((label, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={label} className="flex items-center gap-1.5">
              {i > 0 && (
                <span
                  aria-hidden
                  className={cn('h-px w-4 sm:w-6', done || active ? 'bg-accent' : 'bg-border')}
                />
              )}
              <span
                aria-current={active ? 'step' : undefined}
                className={cn(
                  'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold',
                  active && 'bg-accent/15 text-foreground ring-1 ring-accent/50',
                  done && 'text-accent',
                  !done && !active && 'text-muted-foreground'
                )}
              >
                {done && <Check size={11} aria-hidden />}
                {label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
