import React from 'react';
import { SectionBlock } from '../types/book';
import { ChemReaction, MathText } from './MathText';
import { DiagramRenderer } from './DiagramRenderer';

interface BlockRendererProps {
  block: SectionBlock;
  compact?: boolean;
}

export const BlockRenderer: React.FC<BlockRendererProps> = ({ block, compact = false }) => {
  if (block.type === 'lecture') {
    return (
      <div
        className={`block-lecture rounded-lg border border-amber-300/90 bg-[#FFFDF5] ${
          compact ? 'p-3.5 text-[13px]' : 'p-5 text-[15px]'
        } leading-relaxed text-slate-800`}
      >
        <div className="mb-2.5 flex items-center justify-between border-b border-amber-200/80 pb-1.5">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-amber-900">
            Teacher&apos;s Lecture · Intuition &amp; Deep Concept
          </span>
          <span className="text-[11px] text-amber-800/80">Understand first</span>
        </div>
        <h4 className={`font-editorial font-semibold text-slate-900 ${compact ? 'text-[15px] mb-1.5' : 'text-lg mb-2.5'}`}>
          <MathText text={block.title} />
        </h4>
        <div className="space-y-2.5">
          {block.paragraphs.map((p, idx) => (
            <p key={idx} className="whitespace-pre-line">
              <MathText text={p} />
            </p>
          ))}
        </div>
        {block.analogyPoints && block.analogyPoints.length > 0 && (
          <div className="mt-3 rounded border border-amber-200 bg-amber-50/70 p-3">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-900 mb-1.5">
              {block.analogyTitle ?? 'Mental Model & Real-World Analogy'}
            </p>
            <ul className="list-disc pl-5 space-y-1">
              {block.analogyPoints.map((pt, idx) => (
                <li key={idx} className="whitespace-pre-line">
                  <MathText text={pt} />
                </li>
              ))}
            </ul>
          </div>
        )}
        {block.keyTakeaways && block.keyTakeaways.length > 0 && (
          <div className="mt-3 pt-2 border-t border-amber-200/70">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-900 mb-1">Key Takeaways</p>
            <ul className="list-disc pl-5 space-y-1">
              {block.keyTakeaways.map((kt, idx) => (
                <li key={idx}>
                  <MathText text={kt} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  if (block.type === 'notebook') {
    return (
      <div
        className={`block-notebook notebook-ruled rounded-lg border border-blue-200 ${
          compact ? 'p-3.5 text-[13px]' : 'p-5 text-[15px]'
        } leading-relaxed text-slate-800`}
      >
        <div className="mb-2.5 flex items-center justify-between border-b border-blue-200/80 pb-1.5">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue-900">
            Exam Notebook · Summative Syllabus Notes
          </span>
          <span className="text-[11px] text-blue-800/80">Board-ready precision</span>
        </div>
        <h4 className={`font-editorial font-semibold text-slate-900 ${compact ? 'text-[15px] mb-2' : 'text-lg mb-3'}`}>
          <MathText text={block.title} />
        </h4>
        <div className="space-y-3">
          {block.items.map((item, idx) => {
            if (item.kind === 'definition') {
              return (
                <div key={idx} className="rounded border border-blue-100 bg-blue-50/40 px-3 py-2">
                  <span className="font-semibold text-blue-950">
                    <MathText text={item.term} />:{' '}
                  </span>
                  <MathText text={item.text} />
                </div>
              );
            }
            if (item.kind === 'bullets') {
              return (
                <div key={idx}>
                  {item.heading && (
                    <p className="font-semibold text-slate-900 mb-1">
                      <MathText text={item.heading} />
                    </p>
                  )}
                  <ul className="list-disc pl-5 space-y-1.5">
                    {item.points.map((pt, pIdx) => (
                      <li key={pIdx} className="whitespace-pre-line">
                        <MathText text={pt} />
                      </li>
                    ))}
                  </ul>
                </div>
              );
            }
            if (item.kind === 'equation') {
              return (
                <div key={idx} className="rounded border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                  {item.label && (
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                      <MathText text={item.label} />
                    </p>
                  )}
                  <MathText text={`$$${item.latex}$$`} />
                  {item.note && (
                    <p className="text-xs text-slate-600 mt-1 text-center">
                      <MathText text={item.note} />
                    </p>
                  )}
                </div>
              );
            }
            return (
              <ChemReaction
                key={idx}
                left={item.left}
                condition={item.condition}
                right={item.right}
                highlight={item.highlight}
              />
            );
          })}
        </div>
      </div>
    );
  }

  if (block.type === 'diagram') {
    return (
      <figure className={`rounded-lg border border-stone-300 bg-white ${compact ? 'p-3' : 'p-4'}`}>
        <DiagramRenderer diagramId={block.diagramId} title={block.title} />
        <figcaption className="mt-2.5 border-t border-stone-200 pt-2 text-center text-xs text-slate-600">
          <span className="font-mono-data font-semibold text-slate-900">{block.figureNo}</span>
          <span aria-hidden="true"> · </span>
          <span className="font-semibold text-slate-800">
            <MathText text={block.title} />
          </span>
          <span className="block mt-0.5 text-slate-500">
            <MathText text={block.caption} />
          </span>
        </figcaption>
      </figure>
    );
  }

  if (block.type === 'trap') {
    return (
      <div
        className={`rounded-lg border border-red-200 bg-[#FEF6F6] ${
          compact ? 'p-3.5 text-[12.5px]' : 'p-4 text-sm'
        } text-slate-800`}
      >
        <div className="mb-2 flex items-center justify-between border-b border-red-200 pb-1.5">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-red-900">
            Errata &amp; Exam Trap Alert
          </span>
          <span className="text-[11px] text-red-800/80">Verify carefully</span>
        </div>
        <h4 className="font-semibold text-red-950 mb-2">
          <MathText text={block.title} />
        </h4>
        <div className="space-y-2">
          {block.alerts.map((alert, idx) => (
            <div key={idx} className="rounded border border-red-200/70 bg-white/80 px-3 py-2">
              <p className="font-semibold text-red-900 text-xs uppercase tracking-wide">
                <MathText text={alert.label} />
              </p>
              <p className="mt-0.5 text-slate-700 whitespace-pre-line">
                <span className="font-semibold text-slate-900">Textbook / Common Error: </span>
                <MathText text={alert.issue} />
              </p>
              <p className="mt-0.5 text-emerald-900 whitespace-pre-line">
                <span className="font-semibold">Verified Correction: </span>
                <MathText text={alert.correction} />
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (block.type === 'worked-example') {
    return (
      <div
        className={`rounded-lg border border-emerald-200 bg-[#F4FAF6] ${
          compact ? 'p-3.5 text-[13px]' : 'p-4 text-[14.5px]'
        } text-slate-800`}
      >
        <div className="mb-2 flex items-center justify-between border-b border-emerald-200 pb-1.5">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-900">
            Worked Example &amp; Solution
          </span>
          <span className="text-[11px] text-emerald-800/80">Step-by-step</span>
        </div>
        <h4 className="font-semibold text-emerald-950 mb-1.5">
          <MathText text={block.title} />
        </h4>
        <p className="mb-2.5 rounded border border-emerald-200/80 bg-white px-3 py-2 font-medium text-slate-900 whitespace-pre-line">
          <MathText text={block.problem} />
        </p>
        <ol className="list-decimal pl-5 space-y-1.5 mb-2.5">
          {block.steps.map((s, idx) => (
            <li key={idx} className="whitespace-pre-line">
              <MathText text={s} />
            </li>
          ))}
        </ol>
        <p className="rounded border border-emerald-300 bg-emerald-100/70 px-3 py-1.5 font-semibold text-emerald-950 whitespace-pre-line">
          Final Answer: <MathText text={block.answer} />
        </p>
      </div>
    );
  }

  // Table block
  return (
    <div className="rounded-lg border border-stone-300 bg-white overflow-hidden">
      <div className="border-b border-stone-200 bg-stone-50 px-3.5 py-2 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-900">
          <span className="font-mono-data text-blue-900 mr-2">{block.tableNo}</span>
          <MathText text={block.title} />
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className={`w-full border-collapse text-left ${compact ? 'text-[11.5px]' : 'text-sm'}`}>
          <thead>
            <tr className="bg-slate-900 text-white">
              {block.headers.map((h, idx) => (
                <th key={idx} className="border border-slate-700 px-3 py-2 font-semibold">
                  <MathText text={h} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rIdx) => (
              <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-stone-50' : 'bg-white'}>
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="border border-stone-200 px-3 py-1.5 align-top tabular-nums">
                    <MathText text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {block.caption && (
        <p className="px-3.5 py-1.5 text-xs text-slate-500 border-t border-stone-200 bg-stone-50">
          <MathText text={block.caption} />
        </p>
      )}
    </div>
  );
};
