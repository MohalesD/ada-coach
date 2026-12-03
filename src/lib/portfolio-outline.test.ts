import { describe, expect, it } from 'vitest';
import { buildOutlineView } from './portfolio-outline';

const outline = [
  { key: 'a', title: 'A' },
  { key: 'b', title: 'B' },
  { key: 'c', title: 'C' },
];
const sec = (key: string) => ({ key, title: key.toUpperCase(), content_md: 'x' });

describe('buildOutlineView', () => {
  it('lines drafted sections up with the outline and marks one next', () => {
    const v = buildOutlineView(outline, [sec('b')]);
    expect(v.done).toBe(1);
    expect(v.total).toBe(3);
    expect(v.rows.map((r) => r.isNext)).toEqual([true, false, false]);
    expect(v.rows[1].section?.key).toBe('b');
  });

  it('keeps off-outline sections as extras', () => {
    const v = buildOutlineView(outline, [sec('legacy')]);
    expect(v.extras.map((s) => s.key)).toEqual(['legacy']);
    expect(v.done).toBe(0);
  });

  it('falls back to the drafted list for pre-outline projects', () => {
    const v = buildOutlineView(undefined, [sec('x'), sec('y')]);
    expect(v.total).toBe(2);
    expect(v.done).toBe(2);
    expect(v.rows.every((r) => !r.isNext)).toBe(true);
  });
});
