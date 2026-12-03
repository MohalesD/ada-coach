// Draft-panel view of a project's outline. One job: line up the fixed
// outline with what's been drafted, so the UI can show "2 of 6", mark the
// next section, and keep any off-outline sections from older projects.

import type { ArtifactSection, OutlineItem } from '@/types/portfolio';

export interface OutlineRow {
  key: string;
  title: string;
  section: ArtifactSection | null; // null = not drafted yet
  isNext: boolean;
}

export interface OutlineView {
  rows: OutlineRow[];
  extras: ArtifactSection[]; // drafted sections not in the outline
  done: number;
  total: number;
}

export function buildOutlineView(
  outline: OutlineItem[] | undefined,
  sections: ArtifactSection[]
): OutlineView {
  if (!outline || outline.length === 0) {
    // Pre-outline project: the drafted sections are all there is.
    return {
      rows: sections.map((s) => ({ key: s.key, title: s.title, section: s, isNext: false })),
      extras: [],
      done: sections.length,
      total: sections.length,
    };
  }
  const byKey = new Map(sections.map((s) => [s.key, s]));
  const keys = new Set(outline.map((o) => o.key));
  let nextMarked = false;
  const rows = outline.map((o) => {
    const section = byKey.get(o.key) ?? null;
    const isNext = !section && !nextMarked;
    if (isNext) nextMarked = true;
    return { key: o.key, title: section?.title ?? o.title, section, isNext };
  });
  return {
    rows,
    extras: sections.filter((s) => !keys.has(s.key)),
    done: rows.filter((r) => r.section).length,
    total: outline.length,
  };
}
