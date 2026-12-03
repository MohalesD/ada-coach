import { describe, expect, it } from 'vitest';
import {
  OUTLINES,
  isArtifactType,
  openingMessage,
  outlineProgress,
  remainingSections,
} from './portfolio-outline';

describe('portfolio outlines', () => {
  it('every artifact type has unique, snake_case keys and a question per section', () => {
    for (const outline of Object.values(OUTLINES)) {
      const keys = outline.map((s) => s.key);
      expect(new Set(keys).size).toBe(keys.length);
      for (const s of outline) {
        expect(s.key).toMatch(/^[a-z0-9_-]+$/); // must match portfolio-coach's SECTION_RE
        expect(s.question.trim().endsWith('?') || s.question.trim().endsWith('.')).toBe(true);
      }
    }
  });

  it('guards artifact types', () => {
    expect(isArtifactType('prd')).toBe(true);
    expect(isArtifactType('spec')).toBe(false);
    expect(isArtifactType(null)).toBe(false);
  });

  it('tracks progress and the next section, ignoring off-outline keys', () => {
    const outline = OUTLINES.brief;
    const drafted = [{ key: 'context' }, { key: 'not_in_outline' }];
    const p = outlineProgress(outline, drafted);
    expect(p.done).toBe(1);
    expect(p.total).toBe(outline.length);
    expect(p.next?.key).toBe('problem');
    expect(remainingSections(outline, outline).length).toBe(0);
    expect(outlineProgress(outline, outline).next).toBeNull();
  });

  it('opener confirms the pick, lists every section, and asks the first question', () => {
    const msg = openingMessage('Shift Swap Copilot', 'prototype_spec');
    expect(msg).toContain('**Shift Swap Copilot**');
    expect(msg).toContain('**prototype spec**');
    for (const s of OUTLINES.prototype_spec) expect(msg).toContain(s.title);
    expect(msg).toContain(OUTLINES.prototype_spec[0].question);
    expect(msg).not.toMatch(/[—–]/); // house style: no em/en dashes
  });
});
