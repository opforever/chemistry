import React from 'react';
import katex from 'katex';
import { parseRichMathText } from '../utils/mathParser';

interface MathTextProps {
  text: string;
  className?: string;
}

function renderKatexHtml(expr: string, displayMode: boolean): string {
  return katex.renderToString(expr, {
    displayMode,
    throwOnError: false,
    strict: false,
    trust: true,
  });
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const segments = React.useMemo(() => parseRichMathText(text), [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.kind === 'text') {
          return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
        }
        if (seg.kind === 'bold') {
          return (
            <strong key={idx} className="font-semibold text-slate-900">
              <MathText text={seg.value} />
            </strong>
          );
        }
        if (seg.kind === 'italic') {
          return (
            <em key={idx} className="italic">
              <MathText text={seg.value} />
            </em>
          );
        }
        if (seg.kind === 'code') {
          return (
            <code
              key={idx}
              className="rounded bg-slate-100 px-1.5 py-0.5 font-mono-data text-[0.88em] text-slate-800 border border-slate-200"
            >
              <MathText text={seg.value} />
            </code>
          );
        }
        if (seg.kind === 'inline-math') {
          return (
            <span
              key={idx}
              className="inline-math align-baseline"
              dangerouslySetInnerHTML={{ __html: renderKatexHtml(seg.value, false) }}
            />
          );
        }
        return (
          <span
            key={idx}
            className="block my-2"
            dangerouslySetInnerHTML={{ __html: renderKatexHtml(seg.value, true) }}
          />
        );
      })}
    </span>
  );
};

function wrapLatexIfRaw(expr: string): string {
  if (!expr || expr.includes('$')) return expr;
  if (/[\\^_{}]/.test(expr)) return `$${expr}$`;
  return expr;
}

interface ChemReactionProps {
  left: string;
  condition?: string;
  right: string;
  highlight?: string;
}

export const ChemReaction: React.FC<ChemReactionProps> = ({ left, condition, right, highlight }) => {
  return (
    <div className="chem-eq-box">
      <MathText text={wrapLatexIfRaw(left)} />
      <span className="chem-arrow" aria-label="yields">
        {condition ? <span className="chem-arrow-cond"><MathText text={wrapLatexIfRaw(condition)} /></span> : null}
        <span className="chem-arrow-line" />
      </span>
      <MathText text={wrapLatexIfRaw(right)} />
      {highlight ? (
        <span className="ml-2 rounded border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-sm font-semibold text-blue-900">
          <MathText text={wrapLatexIfRaw(highlight)} />
        </span>
      ) : null}
    </div>
  );
};
