import { describe, expect, it } from 'vitest';
import {
  CASE_AGAINST_BLOCKER,
  caseAgainstIsDue,
  computeReadiness,
  emptyProblemChecks,
  mergeProblemChecks,
  openProblemChecks,
  problemSummary,
  type Coverage,
} from './loop';

const settled: Coverage = { interviews: 'prepared', success_metric: 'defined' };
const tested = [{ id: 'a', resolution: 'tested' as const }];

describe('readiness and the case against', () => {
  it('blocks concluding until the case against is made or declined', () => {
    const r = computeReadiness(settled, tested);
    expect(r.ready).toBe(false);
    expect(r.blockers).toEqual([CASE_AGAINST_BLOCKER]);
    expect(computeReadiness({ ...settled, case_against: 'made' }, tested).ready).toBe(true);
    expect(computeReadiness({ ...settled, case_against: 'declined' }, tested).ready).toBe(true);
  });

  it('is due only when it is the last thing standing', () => {
    expect(caseAgainstIsDue(computeReadiness(settled, tested))).toBe(true);
    expect(caseAgainstIsDue(computeReadiness({ interviews: 'prepared' }, tested))).toBe(false);
    expect(caseAgainstIsDue(computeReadiness({ ...settled, case_against: 'made' }, tested))).toBe(false);
  });
});

describe('problem evidence bar', () => {
  it('only ever moves a check up', () => {
    const prior = mergeProblemChecks(undefined, {
      who: { status: 'evidenced', note: 'night-shift nurses at two clinics' },
    });
    const next = mergeProblemChecks(prior, {
      who: { status: 'claimed', note: 'nurses' },
      frequency: { status: 'claimed', note: 'every shift' },
    });
    expect(next.who).toEqual({ status: 'evidenced', note: 'night-shift nurses at two clinics' });
    expect(next.frequency.status).toBe('claimed');
    expect(next.severity.status).toBe('unknown');
  });

  it('fills a missing note at the same level without downgrading', () => {
    const prior = mergeProblemChecks(undefined, { who: { status: 'claimed', note: null } });
    expect(mergeProblemChecks(prior, { who: { status: 'claimed', note: 'clinic managers' } }).who.note).toBe(
      'clinic managers'
    );
  });

  it('lists open checks and summarizes', () => {
    const p = mergeProblemChecks(emptyProblemChecks(), {
      who: { status: 'evidenced', note: 'x' },
      workaround: { status: 'claimed', note: 'y' },
    });
    expect(openProblemChecks(p)).toEqual(['frequency', 'severity', 'workaround']);
    expect(problemSummary(p)).toContain('Who has it: evidenced');
    expect(problemSummary(undefined)).toContain('How often: unknown');
  });
});
