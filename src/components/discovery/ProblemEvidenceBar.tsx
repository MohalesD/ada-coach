// The problem evidence bar: four chips under the coverage path while Ada is
// framing the problem. One job: show which of who / how often / how badly /
// current workaround the PM has backed with something observed, which are
// only claimed, and which are still open. A read, not a control.

import { cn } from '@/lib/utils';
import {
  PROBLEM_CHECK_LABELS,
  PROBLEM_CHECK_ORDER,
  type ProblemChecks,
  type ProblemStatus,
} from '@/types/discovery';

const STATUS_COPY: Record<ProblemStatus, string> = {
  unknown: 'not covered yet',
  claimed: 'claimed, not yet backed by something you observed',
  evidenced: 'backed by something you observed',
};

export function evidencedCount(checks: ProblemChecks | undefined): number {
  if (!checks) return 0;
  return PROBLEM_CHECK_ORDER.filter((k) => checks[k]?.status === 'evidenced').length;
}

export default function ProblemEvidenceBar({ checks }: { checks: ProblemChecks | undefined }) {
  const done = evidencedCount(checks);
  return (
    <section aria-label="Problem evidence" className="space-y-1.5">
      <p className="text-[11px] text-muted-foreground">
        <span className="font-semibold text-foreground">Problem evidence: {done} of 4</span>
        {done < 4 ? ' · general claims count as a start, specifics you saw count as evidence' : ' · the problem is well defined'}
      </p>
      <ul className="flex flex-wrap gap-1.5">
        {PROBLEM_CHECK_ORDER.map((key) => {
          const state = checks?.[key] ?? { status: 'unknown' as const, note: null };
          const label = PROBLEM_CHECK_LABELS[key];
          const detail = `${label}: ${STATUS_COPY[state.status]}${state.note ? `. "${state.note}"` : ''}`;
          return (
            <li
              key={key}
              title={detail}
              aria-label={detail}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium',
                'transition-colors duration-300 motion-reduce:transition-none',
                state.status === 'evidenced' && 'border-accent bg-accent/15 text-foreground',
                state.status === 'claimed' && 'border-dashed border-accent/60 text-foreground/80',
                state.status === 'unknown' && 'border-border text-muted-foreground'
              )}
            >
              <span aria-hidden className="text-[10px]">
                {state.status === 'evidenced' ? '✓' : state.status === 'claimed' ? '◐' : '○'}
              </span>
              {label}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
