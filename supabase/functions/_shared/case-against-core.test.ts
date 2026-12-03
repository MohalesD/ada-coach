import { describe, expect, it } from 'vitest';
import { caseAgainstMessage, validateCaseAgainst } from './case-against-core';

const allowed = new Set(['https://real.example/a']);
const point = (o: Record<string, unknown> = {}) => ({
  argument: 'Nobody has said they would pay.',
  what_would_change: 'Three pre-orders.',
  assumption_number: 1,
  evidence_backed: false,
  source_urls: [],
  ...o,
});
const valid = {
  points: [point(), point({ evidence_backed: true, source_urls: ['https://real.example/a'] }), point()],
  crux: { statement: 'Buyers will pay before seeing a demo.', assumption_number: 2 },
};

describe('validateCaseAgainst', () => {
  it('accepts a well-formed case', () => {
    const v = validateCaseAgainst(valid, allowed, 3);
    expect(v?.points).toHaveLength(3);
    expect(v?.points[1].evidence_backed).toBe(true);
    expect(v?.crux.assumption_number).toBe(2);
  });

  it('never trusts an invented URL', () => {
    const v = validateCaseAgainst(
      { ...valid, points: [point({ evidence_backed: true, source_urls: ['https://made.up/x'] }), point(), point()] },
      allowed,
      3
    );
    expect(v?.points[0].evidence_backed).toBe(false);
    expect(v?.points[0].source_urls).toEqual([]);
  });

  it('drops out-of-range assumption numbers and rejects thin or crux-less output', () => {
    expect(validateCaseAgainst({ ...valid, crux: { statement: 'x', assumption_number: 9 } }, allowed, 3)?.crux
      .assumption_number).toBeNull();
    expect(validateCaseAgainst({ ...valid, points: [point()] }, allowed, 3)).toBeNull();
    expect(validateCaseAgainst({ points: valid.points }, allowed, 3)).toBeNull();
  });

  it('writes a thread message with every point and the crux, no em dashes', () => {
    const parsed = validateCaseAgainst(valid, allowed, 3);
    if (!parsed) throw new Error('expected a valid case');
    const msg = caseAgainstMessage(parsed);
    expect(msg).toContain('**The case against**');
    expect(msg).toContain('What would change this: Three pre-orders.');
    expect(msg).toContain('**The crux:** Buyers will pay before seeing a demo.');
    expect(msg).not.toMatch(/[—–]/);
  });
});
