// The leading-question reframer, drawn as a marked-up transcript: the
// question with its leading phrases flagged in ink, Ada's notes in the
// margin, and under the rule the question she would hand back instead.

import { useState } from 'react';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { DIFFERENCE as t } from '@/content/landing';
import { Ink } from './Ink';

export default function Reframer() {
  const [index, setIndex] = useState(0);
  const [reframed, setReframed] = useState(false);
  const item = t.reframes[index] ?? t.reframes[0];
  const total = t.reframes.length;
  const flags = item.asked.flatMap(([, flag]) => (flag ? [flag.toLowerCase()] : []));

  function next() {
    setIndex((n) => (n + 1) % total);
    setReframed(false);
  }

  return (
    <div className={`lp-rf${reframed ? ' lp-rf-done' : ''}`}>
      <div className="lp-rf-asked">
        <p className="lp-label">{t.askedLabel}</p>
        <p className="lp-rf-q" key={index}>
          {item.asked.map(([text, flag], n) =>
            flag ? (
              // Underlined when flagged, struck through once Ada has reframed it.
              <Ink key={n} mark="squiggle" delay={0.3 + n * 0.18} also={reframed && 'strike'}>
                {text}
              </Ink>
            ) : (
              <span key={n}>{text}</span>
            ),
          )}
        </p>
        <p className="lp-note lp-rf-flags" key={`flags-${index}`}>
          {flags.join(' · ')}
        </p>
      </div>

      <div className="lp-rf-better" aria-live="polite">
        <p className="lp-label">{t.betterLabel}</p>
        {reframed ? (
          <div key={index} className="lp-rf-answer">
            <p className="lp-rf-q">{item.better}</p>
            <p className="lp-rf-why">{item.why}</p>
          </div>
        ) : (
          <div className="lp-rf-wait" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        )}
      </div>

      <div className="lp-rf-actions">
        {reframed ? (
          <button type="button" className="lp-btn lp-btn-ghost" onClick={() => setReframed(false)}>
            <RotateCcw aria-hidden="true" />
            {t.again}
          </button>
        ) : (
          <button type="button" className="lp-btn" onClick={() => setReframed(true)}>
            <Sparkles aria-hidden="true" />
            {t.action}
          </button>
        )}
        <button type="button" className="lp-btn lp-btn-ghost" onClick={next}>
          {t.next}
          <ArrowRight aria-hidden="true" />
        </button>
        <span className="lp-rf-count">{t.count(index + 1, total)}</span>
      </div>
    </div>
  );
}
