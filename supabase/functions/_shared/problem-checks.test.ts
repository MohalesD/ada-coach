import { describe, expect, it } from 'vitest';
import { validateProblemChecks } from './problem-checks';

const full = {
  who: { status: 'evidenced', note: 'three PMs I interviewed' },
  frequency: { status: 'claimed', note: 'weekly' },
  severity: { status: 'unknown', note: 'should be dropped' },
  workaround: { status: 'claimed', note: '  spreadsheets  ' },
};

describe('validateProblemChecks', () => {
  it('accepts a complete grading and normalizes notes', () => {
    const v = validateProblemChecks(full);
    expect(v?.who.status).toBe('evidenced');
    expect(v?.severity).toEqual({ status: 'unknown', note: null });
    expect(v?.workaround.note).toBe('spreadsheets');
  });

  it('rejects missing checks or bad statuses', () => {
    const { who: _omit, ...missing } = full;
    void _omit;
    expect(validateProblemChecks(missing)).toBeNull();
    expect(validateProblemChecks({ ...full, who: { status: 'proven', note: 'x' } })).toBeNull();
    expect(validateProblemChecks(null)).toBeNull();
  });
});
