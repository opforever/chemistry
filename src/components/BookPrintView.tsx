import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { BookUnit, PedagogicalMode, SectionBlock } from '../types/book';
import { EXCLUDED_UNIT_1_NOTE } from '../data/bookCatalog';
import { InsideTitlePage, OuterBackCover, OuterFrontCover } from './BookCovers';
import { BlockRenderer } from './BlockRenderer';
import { MathText } from './MathText';
import { buildAlphabeticalIndex, MeasurableBlock, packBlocksIntoPages } from '../utils/pagination';

interface BookPrintViewProps {
  units: BookUnit[];
  mode: PedagogicalMode;
  onBackToReader?: () => void;
  onDownloadPdf?: () => void;
  isExportingPdf?: boolean;
}

type PrintNodeDescriptor = {
  id: string;
  unitNumber: number;
  sectionId?: string;
  figureNo?: string;
  figureTitle?: string;
  tableNo?: string;
  tableTitle?: string;
  forceBreakBefore?: boolean;
  runningHeader: string;
  render: () => React.ReactNode;
};

const MAX_A4_BODY_HEIGHT_PX = 865;
const BLOCK_GAP_PX = 10;

function toRoman(num: number): string {
  const map: Array<[number, string]> = [
    [10, 'x'],
    [9, 'ix'],
    [5, 'v'],
    [4, 'iv'],
    [1, 'i'],
  ];
  let n = num;
  let out = '';
  for (const [val, sym] of map) {
    while (n >= val) {
      out += sym;
      n -= val;
    }
  }
  return out;
}

export const BookPrintView: React.FC<BookPrintViewProps> = ({
  units,
  mode,
  onBackToReader,
  onDownloadPdf,
  isExportingPdf = false,
}) => {
  const measureContainerRef = useRef<HTMLDivElement>(null);

  const descriptors = useMemo<PrintNodeDescriptor[]>(() => {
    const items: PrintNodeDescriptor[] = [];

    for (const unit of units) {
      const header = `Unit ${unit.unitNumber} · ${unit.title}`;

      // Unit Opener + Summative SLO Map
      items.push({
        id: `u${unit.unitNumber}-opener`,
        unitNumber: unit.unitNumber,
        forceBreakBefore: true,
        runningHeader: header,
        render: () => (
          <div className="border-b-2 border-slate-900 pb-4 mb-2">
            <div className="flex items-center justify-between text-[11px] font-mono-data uppercase tracking-[0.16em] text-blue-900 mb-1.5">
              <span>Unit {unit.unitNumber}</span>
              <span>{unit.domain}</span>
            </div>
            <h2 className="font-editorial text-[26px] leading-tight font-bold text-slate-900">
              <MathText text={unit.title} />
            </h2>
            <p className="mt-1 text-[13px] font-medium text-slate-600">
              <MathText text={unit.subtitle} />
            </p>
            <p className="mt-3 text-[12.5px] leading-relaxed text-slate-800">
              <MathText text={unit.overview} />
            </p>
            <div className="mt-2.5 rounded border border-stone-300 bg-stone-50 p-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-900 mb-1">
                Summative Theory SLOs Covered ({unit.slos.length} Outcomes · Formative &amp; PBA Excluded)
              </p>
              <div className="grid grid-cols-2 gap-x-3.5 gap-y-0.5 text-[9.8px] text-slate-700 leading-tight">
                {unit.slos.map((s) => (
                  <div key={s.code}>
                    <span className="font-mono-data font-semibold text-blue-950">{s.code}</span> [{s.cognitive}]:{' '}
                    <MathText text={s.statement} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ),
      });

      // Sections & Filtered Blocks (split long lectures, notebooks, tables so nothing clips > 935px)
      for (const sec of unit.sections) {
        const filteredBlocks = sec.blocks.filter((b: SectionBlock) => {
          if (mode === 'lecture' && b.type === 'notebook') return false;
          if (mode === 'notes' && b.type === 'lecture') return false;
          return true;
        });

        items.push({
          id: `sec-${sec.id}-head`,
          unitNumber: unit.unitNumber,
          sectionId: sec.id,
          runningHeader: header,
          render: () => (
            <div className="border-b border-stone-300 pt-2 pb-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono-data text-[11px] font-semibold uppercase tracking-wider text-blue-900">
                  {sec.sectionCode}
                </span>
                <span className="font-mono-data text-[10px] text-slate-500">
                  SLOs: {sec.sloRefs.join(', ')}
                </span>
              </div>
              <h3 className="font-editorial text-[18px] font-bold text-slate-900 mt-0.5">
                <MathText text={sec.title} />
              </h3>
            </div>
          ),
        });

        filteredBlocks.forEach((blk, idx) => {
          if (
            blk.type === 'lecture' &&
            (blk.paragraphs.length > 1 ||
              blk.paragraphs[0]?.length > 480 ||
              (blk.analogyPoints?.length && blk.keyTakeaways?.length && blk.paragraphs[0]?.length > 260))
          ) {
            const hasAddons = !!(blk.analogyPoints?.length || blk.keyTakeaways?.length);
            const splitAddonsSeparately =
              hasAddons && (blk.paragraphs[blk.paragraphs.length - 1]?.length ?? 0) > 260;

            blk.paragraphs.forEach((p, pIdx) => {
              const isFirst = pIdx === 0;
              const isLast = pIdx === blk.paragraphs.length - 1;
              items.push({
                id: `sec-${sec.id}-blk-${idx}-p${pIdx}`,
                unitNumber: unit.unitNumber,
                sectionId: sec.id,
                runningHeader: header,
                render: () => (
                  <BlockRenderer
                    block={{
                      type: 'lecture',
                      title: isFirst ? blk.title : `${blk.title} (cont.)`,
                      paragraphs: [p],
                      ...(!splitAddonsSeparately && isLast && blk.analogyPoints
                        ? { analogyTitle: blk.analogyTitle, analogyPoints: blk.analogyPoints }
                        : {}),
                      ...(!splitAddonsSeparately && isLast && blk.keyTakeaways
                        ? { keyTakeaways: blk.keyTakeaways }
                        : {}),
                    }}
                    compact
                  />
                ),
              });
            });

            if (splitAddonsSeparately) {
              items.push({
                id: `sec-${sec.id}-blk-${idx}-addons`,
                unitNumber: unit.unitNumber,
                sectionId: sec.id,
                runningHeader: header,
                render: () => (
                  <BlockRenderer
                    block={{
                      type: 'lecture',
                      title: `${blk.title} — Analogy & Takeaways`,
                      paragraphs: [],
                      ...(blk.analogyPoints
                        ? { analogyTitle: blk.analogyTitle, analogyPoints: blk.analogyPoints }
                        : {}),
                      ...(blk.keyTakeaways ? { keyTakeaways: blk.keyTakeaways } : {}),
                    }}
                    compact
                  />
                ),
              });
            }
          } else if (blk.type === 'notebook' && blk.items.length > 3) {
            for (let start = 0; start < blk.items.length; start += 3) {
              const slice = blk.items.slice(start, start + 3);
              items.push({
                id: `sec-${sec.id}-blk-${idx}-n${start}`,
                unitNumber: unit.unitNumber,
                sectionId: sec.id,
                runningHeader: header,
                render: () => (
                  <BlockRenderer
                    block={{
                      type: 'notebook',
                      title: start === 0 ? blk.title : `${blk.title} (cont.)`,
                      items: slice,
                    }}
                    compact
                  />
                ),
              });
            }
          } else if (blk.type === 'trap' && blk.alerts.length > 2) {
            for (let start = 0; start < blk.alerts.length; start += 2) {
              const slice = blk.alerts.slice(start, start + 2);
              items.push({
                id: `sec-${sec.id}-blk-${idx}-tr${start}`,
                unitNumber: unit.unitNumber,
                sectionId: sec.id,
                runningHeader: header,
                render: () => (
                  <BlockRenderer
                    block={{
                      type: 'trap',
                      title: start === 0 ? blk.title : `${blk.title} (cont.)`,
                      alerts: slice,
                    }}
                    compact
                  />
                ),
              });
            }
          } else if (blk.type === 'table' && blk.rows.length > 6) {
            for (let start = 0; start < blk.rows.length; start += 6) {
              const slice = blk.rows.slice(start, start + 6);
              items.push({
                id: `sec-${sec.id}-blk-${idx}-t${start}`,
                unitNumber: unit.unitNumber,
                sectionId: sec.id,
                tableNo: start === 0 ? blk.tableNo : undefined,
                tableTitle: start === 0 ? blk.title : undefined,
                runningHeader: header,
                render: () => (
                  <BlockRenderer
                    block={{
                      type: 'table',
                      tableNo: start === 0 ? blk.tableNo : `${blk.tableNo} (cont.)`,
                      title: blk.title,
                      headers: blk.headers,
                      rows: slice,
                      caption: start + 6 >= blk.rows.length ? blk.caption : undefined,
                    }}
                    compact
                  />
                ),
              });
            }
          } else {
            items.push({
              id: `sec-${sec.id}-blk-${idx}`,
              unitNumber: unit.unitNumber,
              sectionId: sec.id,
              figureNo: blk.type === 'diagram' ? blk.figureNo : undefined,
              figureTitle: blk.type === 'diagram' ? blk.title : undefined,
              tableNo: blk.type === 'table' ? blk.tableNo : undefined,
              tableTitle: blk.type === 'table' ? blk.title : undefined,
              runningHeader: header,
              render: () => <BlockRenderer block={blk} compact />,
            });
          }
        });
      }

      // Master Summary Table (chunked max 6 rows per slice for guaranteed A4 fit)
      const masterRows = unit.masterSummary.rows;
      for (let mStart = 0; mStart < masterRows.length; mStart += 6) {
        const mSlice = masterRows.slice(mStart, mStart + 6);
        items.push({
          id: `u${unit.unitNumber}-master-${mStart}`,
          unitNumber: unit.unitNumber,
          tableNo: mStart === 0 ? `Summary ${unit.unitNumber}` : undefined,
          tableTitle: mStart === 0 ? unit.masterSummary.title : undefined,
          runningHeader: header,
          render: () => (
            <BlockRenderer
              block={{
                type: 'table',
                tableNo: mStart === 0 ? `Table ${unit.unitNumber}.M` : `Table ${unit.unitNumber}.M (cont.)`,
                title: unit.masterSummary.title,
                headers: unit.masterSummary.headers,
                rows: mSlice,
              }}
              compact
            />
          ),
        });
      }

      // Unit Checkup MCQs + Answer Key (chunked 2 per slice to guarantee clean A4 fit)
      for (let qStart = 0; qStart < unit.quiz.length; qStart += 2) {
        const quizSlice = unit.quiz.slice(qStart, qStart + 2);
        items.push({
          id: `u${unit.unitNumber}-quiz-${qStart}`,
          unitNumber: unit.unitNumber,
          runningHeader: header,
          render: () => (
            <div className="rounded-lg border border-stone-300 bg-white p-3.5 text-[11.5px]">
              <h4 className="font-editorial text-[14.5px] font-bold text-slate-900 border-b border-stone-200 pb-1.5 mb-2">
                Unit {unit.unitNumber} Conceptual Checkup MCQs &amp; Key{' '}
                {unit.quiz.length > 2 ? `(Q${qStart + 1}–Q${qStart + quizSlice.length})` : ''}
              </h4>
              <div className="space-y-2">
                {quizSlice.map((q, qIdx) => (
                  <div key={q.id} className="border-b border-stone-100 pb-2 last:border-b-0 last:pb-0">
                    <p className="font-semibold text-slate-900">
                      {qStart + qIdx + 1}. <MathText text={q.question} />
                    </p>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 mt-1 pl-3 text-slate-700">
                      {q.options.map((opt, oIdx) => (
                        <div key={oIdx}>
                          <span className="font-mono-data font-semibold">{String.fromCharCode(65 + oIdx)}.</span>{' '}
                          <MathText text={opt} />
                        </div>
                      ))}
                    </div>
                    <p className="mt-1 pl-3 text-[10.5px] text-emerald-900">
                      <strong>Answer: {String.fromCharCode(65 + q.correctIndex)}</strong> —{' '}
                      <MathText text={q.explanation} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ),
        });
      }

      // FBISE SRQ & ERQ Model Questions (1 per card to guarantee clean A4 fit)
      unit.examQuestions.forEach((eq, eqIdx) => {
        items.push({
          id: `u${unit.unitNumber}-srq-${eqIdx}`,
          unitNumber: unit.unitNumber,
          runningHeader: header,
          render: () => (
            <div className="rounded-lg border border-stone-300 bg-stone-50/70 p-3.5 text-[11.5px]">
              {eqIdx === 0 && (
                <h4 className="font-editorial text-[14.5px] font-bold text-slate-900 border-b border-stone-200 pb-1.5 mb-2">
                  Unit {unit.unitNumber} Board-Style SRQ &amp; ERQ Model Solutions
                </h4>
              )}
              <div className="rounded border border-stone-200 bg-white p-2.5">
                <p className="font-semibold text-slate-900 whitespace-pre-line">
                  <span className="font-mono-data text-blue-900 mr-1.5">
                    [{eq.type} · {eq.marks} Marks]
                  </span>
                  <MathText text={eq.question} />
                </p>
                <ul className="mt-1.5 list-disc pl-5 space-y-1 text-slate-700">
                  {eq.modelAnswer.map((ans, aIdx) => (
                    <li key={aIdx} className="whitespace-pre-line">
                      <MathText text={ans} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ),
        });
      });
    }

    return items;
  }, [units, mode]);

  const descriptorMap = useMemo(() => {
    const m = new Map<string, PrintNodeDescriptor>();
    for (const d of descriptors) m.set(d.id, d);
    return m;
  }, [descriptors]);

  const paginationKey = useMemo(
    () => `${mode}:${units.map((u) => u.unitNumber).join(',')}`,
    [units, mode],
  );
  const [paginationState, setPaginationState] = useState<{
    key: string;
    result: ReturnType<typeof packBlocksIntoPages>;
  } | null>(null);
  const pagination = paginationState?.key === paginationKey ? paginationState.result : null;

  useLayoutEffect(() => {
    if (paginationState?.key === paginationKey) {
      return;
    }
    document.documentElement.dataset.bookReady = 'false';
    const container = measureContainerRef.current;
    if (!container) return;

    const measured: MeasurableBlock[] = descriptors.map((d) => {
      const el = container.querySelector(`[data-measure-id="${d.id}"]`) as HTMLElement | null;
      const heightPx = el ? Math.ceil(el.getBoundingClientRect().height) : 120;
      return {
        id: d.id,
        unitNumber: d.unitNumber,
        sectionId: d.sectionId,
        figureNo: d.figureNo,
        figureTitle: d.figureTitle,
        tableNo: d.tableNo,
        tableTitle: d.tableTitle,
        heightPx,
        forceBreakBefore: d.forceBreakBefore,
        runningHeader: d.runningHeader,
      };
    });

    const packed = packBlocksIntoPages(measured, MAX_A4_BODY_HEIGHT_PX, BLOCK_GAP_PX);
    setPaginationState({ key: paginationKey, result: packed });
    requestAnimationFrame(() => {
      document.documentElement.dataset.bookReady = 'true';
    });
  }, [descriptors, paginationKey, paginationState]);

  const compiledIndex = useMemo(() => {
    if (!pagination) return [];
    const allRefs = units.flatMap((u) => u.indexTerms);
    return buildAlphabeticalIndex(allRefs, pagination.sectionStartPages, 0);
  }, [units, pagination]);

  // Split TOC entries across A4 sheets cleanly (max 20 rows per page to accommodate wrapped unit titles)
  const tocRows = useMemo(() => {
    if (!pagination) return [];
    const rows: Array<{ isUnit: boolean; code: string; title: string; page: number }> = [];
    for (const u of units) {
      rows.push({
        isUnit: true,
        code: `Unit ${u.unitNumber}`,
        title: u.title,
        page: pagination.unitStartPages[u.unitNumber] ?? 1,
      });
      for (const s of u.sections) {
        rows.push({
          isUnit: false,
          code: s.sectionCode,
          title: s.title,
          page: pagination.sectionStartPages[s.id] ?? 1,
        });
      }
    }
    return rows;
  }, [units, pagination]);

  const tocChunks = useMemo(() => {
    const chunks: typeof tocRows[] = [];
    const size = 20;
    for (let i = 0; i < tocRows.length; i += size) {
      chunks.push(tocRows.slice(i, i + size));
    }
    return chunks.length ? chunks : [[]];
  }, [tocRows]);

  const figureAndTableRows = useMemo(() => {
    if (!pagination) return [];
    return [
      ...pagination.figurePages.map((f) => ({ code: f.figureNo, title: f.title, page: f.pageNumber })),
      ...pagination.tablePages.map((t) => ({ code: t.tableNo, title: t.title, page: t.pageNumber })),
    ];
  }, [pagination]);

  const figTableChunks = useMemo(() => {
    const chunks: typeof figureAndTableRows[] = [];
    const size = 22;
    for (let i = 0; i < figureAndTableRows.length; i += size) {
      chunks.push(figureAndTableRows.slice(i, i + size));
    }
    return chunks.length ? chunks : [[]];
  }, [figureAndTableRows]);

  const indexChunks = useMemo(() => {
    const chunks: typeof compiledIndex[] = [];
    const size = 32; // 2 columns x 16 rows per page (fits cleanly with wrapped terms)
    for (let i = 0; i < compiledIndex.length; i += size) {
      chunks.push(compiledIndex.slice(i, i + size));
    }
    return chunks.length ? chunks : [[]];
  }, [compiledIndex]);

  let romanPage = 1;
  const totalBodyPages = pagination?.totalPages ?? 0;
  const singleUnitLabel =
    units.length === 1 ? `Unit ${units[0].unitNumber}: ${units[0].title}` : undefined;

  return (
    <div className="min-h-screen bg-stone-200 text-slate-900">
      {/* Control Bar (hidden in print/PDF) */}
      <div className="no-print sticky top-0 z-40 border-b border-stone-300 bg-white/95 backdrop-blur px-6 py-3 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-4">
          {onBackToReader && (
            <button
              type="button"
              onClick={onBackToReader}
              className="rounded-md border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-stone-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              Back to Interactive Reader
            </button>
          )}
          <div className="text-xs text-slate-600">
            <span className="font-semibold text-slate-900">Full Printable Book Edition</span>
            <span aria-hidden="true"> · </span>
            <span className="font-mono-data tabular-nums">
              {units.length} Unit{units.length > 1 ? 's' : ''} · {totalBodyPages} Content Pages
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-md border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-stone-50 transition-colors cursor-pointer whitespace-nowrap"
          >
            Print / Browser PDF
          </button>
          {onDownloadPdf && (
            <button
              type="button"
              onClick={onDownloadPdf}
              disabled={isExportingPdf}
              className="rounded-md bg-[#0B1528] px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isExportingPdf ? 'Generating PDF...' : 'Download Complete Book PDF'}
            </button>
          )}
        </div>
      </div>

      {/* Hidden Off-screen Exact-Width Measurement Pass (unmounted once pagination finishes) */}
      {!pagination && (
        <div
          ref={measureContainerRef}
          aria-hidden="true"
          className="pointer-events-none fixed left-[-9999px] top-0 bg-white"
          style={{ width: '174mm' }}
        >
          {descriptors.map((d) => (
            <div key={d.id} data-measure-id={d.id} style={{ marginBottom: `${BLOCK_GAP_PX}px` }}>
              {d.render()}
            </div>
          ))}
        </div>
      )}

      {/* Rendered A4 Book Sheets */}
      <div className="print-only-container flex flex-col items-center gap-6 py-8">
        {/* 1. Outer Front Cover */}
        <div className="shadow-xl">
          <OuterFrontCover totalUnits={units.length} totalPages={totalBodyPages} singleUnitLabel={singleUnitLabel} />
        </div>

        {/* 2. Inside Title Page (Page i) */}
        <div className="shadow-xl relative">
          <InsideTitlePage totalUnits={units.length} totalPages={totalBodyPages} singleUnitLabel={singleUnitLabel} />
        </div>

        {/* 3. Preface & Paginated Excluded Formative/PBA Audit Pages */}
        <div className="a4-sheet shadow-xl flex flex-col justify-between p-[18mm] bg-white">
          <div>
            <div className="flex justify-between items-center border-b border-stone-300 pb-2 text-[10px] font-mono-data uppercase tracking-widest text-slate-500">
              <span>Preface &amp; Curriculum Scope Audit</span>
              <span>FBISE Grade XI · Summative Theory</span>
            </div>
            <h2 className="font-editorial text-2xl font-bold text-slate-900 mt-5 mb-3">
              How to Study From This Book
            </h2>
            <div className="space-y-3 text-[12.5px] leading-relaxed text-slate-700">
              <p>
                Every topic in this textbook is deliberately structured in two complementary layers. First, the{' '}
                <strong>Teacher&apos;s Lecture</strong> builds physical intuition, analogies, and mental models so you
                understand <em>why</em> a law or trend works before memorizing anything. Second, the{' '}
                <strong>Exam Notebook</strong> presents crisp, board-ready definitions, mathematical derivations in
                LaTeX, balanced chemical equations, and vector diagrams ready for examination recall.
              </p>
              <p>
                Wherever the standard printed textbook contains typographical errors, smudged formulas, or scientific
                inaccuracies (such as swapped donor/acceptor semiconductor labels or impossible electron configurations),{' '}
                <strong>Errata &amp; Exam Trap Alerts</strong> document and correct them explicitly.
              </p>
            </div>

            <div className="mt-5 rounded-lg border border-stone-300 bg-stone-50 p-4">
              <h3 className="font-editorial text-base font-bold text-slate-900 mb-2">
                Excluded Formative &amp; Practical-Based Assessment (PBA) Audit
              </h3>
              <p className="text-[11.5px] text-slate-600 mb-2">
                In strict accordance with the National Curriculum Assessment Framework (2024 Scheme), all Formative SLOs
                and PBA lab items have been omitted from the chapters so every page targets Summative Theory mastery:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-[10.8px] text-slate-700 leading-snug">
                <li>{EXCLUDED_UNIT_1_NOTE}</li>
                {units
                  .flatMap((u) => u.excludedFormativeOrPba.map((ex) => ({ unitNumber: u.unitNumber, ex })))
                  .slice(0, 10)
                  .map((item, i) => (
                    <li key={`pref-1-${i}`}>
                      <strong>Unit {item.unitNumber}:</strong> <MathText text={item.ex} />
                    </li>
                  ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-stone-300 pt-2 flex justify-between text-[10.5px] font-mono-data text-slate-500">
            <span>Principles of Modern Chemistry — Grade XI</span>
            <span>Page {toRoman(romanPage++)}</span>
          </div>
        </div>

        {(() => {
          const allEx = units.flatMap((u) =>
            u.excludedFormativeOrPba.map((ex) => ({ unitNumber: u.unitNumber, ex })),
          );
          const remaining = allEx.slice(10);
          const chunks: Array<typeof allEx> = [];
          for (let i = 0; i < remaining.length; i += 16) {
            chunks.push(remaining.slice(i, i + 16));
          }
          return chunks.map((chunk, cIdx) => {
            const pLabel = toRoman(romanPage++);
            return (
              <div key={`pref-cont-${cIdx}`} className="a4-sheet shadow-xl flex flex-col justify-between p-[18mm] bg-white">
                <div>
                  <div className="flex justify-between items-center border-b border-stone-300 pb-2 text-[10px] font-mono-data uppercase tracking-widest text-slate-500">
                    <span>Excluded Formative &amp; PBA Scope Audit (cont.)</span>
                    <span>FBISE Grade XI · Summative Theory</span>
                  </div>
                  <h2 className="font-editorial text-xl font-bold text-slate-900 mt-4 mb-3">
                    Excluded Formative &amp; PBA Topics Log (Part {cIdx + 2})
                  </h2>
                  <div className="rounded-lg border border-stone-300 bg-stone-50 p-4">
                    <ul className="list-disc pl-5 space-y-1.5 text-[11px] text-slate-700 leading-snug">
                      {chunk.map((item, i) => (
                        <li key={`pref-${cIdx}-${i}`}>
                          <strong>Unit {item.unitNumber}:</strong> <MathText text={item.ex} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="border-t border-stone-300 pt-2 flex justify-between text-[10.5px] font-mono-data text-slate-500">
                  <span>Principles of Modern Chemistry — Grade XI</span>
                  <span>Page {pLabel}</span>
                </div>
              </div>
            );
          });
        })()}

        {/* 4. Table of Contents (Exact Page Numbers) */}
        {tocChunks.map((chunk, chunkIdx) => {
          const pLabel = toRoman(romanPage++);
          return (
            <div key={`toc-${chunkIdx}`} className="a4-sheet shadow-xl flex flex-col justify-between p-[18mm] bg-white">
              <div>
                <div className="flex justify-between items-center border-b border-stone-300 pb-2 text-[10px] font-mono-data uppercase tracking-widest text-slate-500">
                  <span>Table of Contents</span>
                  <span>Exact Paginated Reference</span>
                </div>
                <h2 className="font-editorial text-2xl font-bold text-slate-900 mt-4 mb-4">
                  Table of Contents {tocChunks.length > 1 ? `(Part ${chunkIdx + 1})` : ''}
                </h2>
                <div className="divide-y divide-stone-200 text-[12px]">
                  {chunk.map((row, idx) => (
                    <div
                      key={idx}
                      className={`flex items-baseline justify-between py-1.5 ${
                        row.isUnit ? 'font-bold text-slate-900 pt-2.5' : 'pl-5 text-slate-700'
                      }`}
                    >
                      <span className="pr-3">
                        <span className="font-mono-data text-blue-900 mr-2">{row.code}</span>
                        <MathText text={row.title} />
                      </span>
                      <span className="font-mono-data tabular-nums text-slate-900 shrink-0">{row.page}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t border-stone-300 pt-2 flex justify-between text-[10.5px] font-mono-data text-slate-500">
                <span>Table of Contents</span>
                <span>Page {pLabel}</span>
              </div>
            </div>
          );
        })}

        {/* 5. List of Figures & Tables */}
        {figTableChunks.map((chunk, chunkIdx) => {
          const pLabel = toRoman(romanPage++);
          return (
            <div key={`figtoc-${chunkIdx}`} className="a4-sheet shadow-xl flex flex-col justify-between p-[18mm] bg-white">
              <div>
                <div className="flex justify-between items-center border-b border-stone-300 pb-2 text-[10px] font-mono-data uppercase tracking-widest text-slate-500">
                  <span>List of Figures &amp; Data Tables</span>
                  <span>Vector Diagrams &amp; Reference Tables</span>
                </div>
                <h2 className="font-editorial text-2xl font-bold text-slate-900 mt-4 mb-4">
                  List of Figures &amp; Tables {figTableChunks.length > 1 ? `(Part ${chunkIdx + 1})` : ''}
                </h2>
                <div className="divide-y divide-stone-200 text-[11.5px]">
                  {chunk.map((row, idx) => (
                    <div key={idx} className="flex items-baseline justify-between py-1.5 text-slate-700">
                      <span className="pr-3">
                        <span className="font-mono-data font-semibold text-blue-900 mr-2">{row.code}</span>
                        <MathText text={row.title} />
                      </span>
                      <span className="font-mono-data tabular-nums text-slate-900 shrink-0">{row.page}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t border-stone-300 pt-2 flex justify-between text-[10.5px] font-mono-data text-slate-500">
                <span>List of Figures &amp; Tables</span>
                <span>Page {pLabel}</span>
              </div>
            </div>
          );
        })}

        {/* 6. Paginated Book Content Pages (Arabic Page 1..N) */}
        {pagination?.pages.map((page) => (
          <div key={`body-${page.pageNumber}`} className="a4-sheet shadow-xl flex flex-col justify-between p-[18mm] bg-white">
            {/* Running Header */}
            <div className="flex justify-between items-center border-b border-stone-300 pb-2 text-[10px] font-mono-data uppercase tracking-widest text-slate-500">
              <span>
                <MathText text={page.runningHeader} />
              </span>
              <span>Grade XI · Summative Theory</span>
            </div>

            {/* Body Blocks */}
            <div className="flex-1 py-3 flex flex-col" style={{ gap: `${BLOCK_GAP_PX}px` }}>
              {page.blockIds.map((bid) => {
                const desc = descriptorMap.get(bid);
                if (!desc) return null;
                return <div key={bid}>{desc.render()}</div>;
              })}
            </div>

            {/* Running Footer */}
            <div className="border-t border-stone-300 pt-2 flex justify-between text-[10.5px] font-mono-data text-slate-600 tabular-nums">
              <span>Principles of Modern Chemistry — Master Edition</span>
              <span className="font-semibold text-slate-900">Page {page.pageNumber}</span>
            </div>
          </div>
        ))}

        {/* 7. Comprehensive Alphabetical Subject Index */}
        {indexChunks.map((chunk, chunkIdx) => (
          <div key={`idx-${chunkIdx}`} className="a4-sheet shadow-xl flex flex-col justify-between p-[18mm] bg-white">
            <div>
              <div className="flex justify-between items-center border-b border-stone-300 pb-2 text-[10px] font-mono-data uppercase tracking-widest text-slate-500">
                <span>Subject Index</span>
                <span>Alphabetical Reference</span>
              </div>
              <h2 className="font-editorial text-2xl font-bold text-slate-900 mt-4 mb-4">
                Alphabetical Index {indexChunks.length > 1 ? `(Part ${chunkIdx + 1})` : ''}
              </h2>
              <div className="grid grid-cols-2 gap-x-8 gap-y-1.5 text-[11.5px]">
                {chunk.map((entry, idx) => (
                  <div key={idx} className="flex items-baseline justify-between border-b border-stone-100 pb-1">
                    <span className="text-slate-800 pr-2">
                      <MathText text={entry.term} />
                      {entry.subterm ? (
                        <span className="text-slate-500 italic">
                          , <MathText text={entry.subterm} />
                        </span>
                      ) : null}
                    </span>
                    <span className="font-mono-data tabular-nums font-semibold text-blue-900 shrink-0">
                      {entry.pages.join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-stone-300 pt-2 flex justify-between text-[10.5px] font-mono-data text-slate-500">
              <span>Alphabetical Subject Index</span>
              <span>Index {chunkIdx + 1}</span>
            </div>
          </div>
        ))}

        {/* 8. Outer Back Cover */}
        <div className="shadow-xl">
          <OuterBackCover totalUnits={units.length} totalPages={totalBodyPages} singleUnitLabel={singleUnitLabel} />
        </div>
      </div>
    </div>
  );
};
