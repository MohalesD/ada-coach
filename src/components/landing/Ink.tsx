// Ada's hand: marks drawn in ink over text, the way a coach marks up an
// interview transcript. Each mark is one SVG path that draws itself in.

import type { CSSProperties, ReactNode } from 'react';

const PATHS = {
  circle: 'M50 4 C 82 2, 98 14, 96 27 C 94 42, 70 48, 46 46 C 20 44, 3 36, 5 22 C 7 9, 30 3, 60 6',
  underline: 'M2 6 C 25 1, 50 9, 75 4 S 95 5, 98 6',
  squiggle: 'M2 5 q 8 -6 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0',
  strike: 'M1 5 C 30 2, 60 8, 99 4',
} as const;

export type InkMark = keyof typeof PATHS;

export function Ink({
  mark,
  children,
  delay = 0,
  also,
}: {
  mark: InkMark;
  children: ReactNode;
  /** Seconds to wait before the mark draws. */
  delay?: number;
  /** A second mark laid over the first (a strike over an underlined phrase). */
  also?: InkMark | false;
}) {
  return (
    <span className="lp-ink" style={{ '--ink-d': `${delay}s` } as CSSProperties}>
      {children}
      <Stroke mark={mark} />
      {also && <Stroke mark={also} />}
    </span>
  );
}

function Stroke({ mark }: { mark: InkMark }) {
  return (
    <svg
      className={`lp-ink-${mark}`}
      viewBox={mark === 'circle' ? '0 0 100 50' : '0 0 100 10'}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={PATHS[mark]} pathLength={1} />
    </svg>
  );
}
