import React, { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Download, FileText, Printer, RotateCcw, Search, XCircle } from 'lucide-react';
import { BookUnit, PedagogicalMode } from '../types/book';
import { EXCLUDED_UNIT_1_NOTE } from '../data/bookCatalog';
import { OuterBackCover, OuterFrontCover } from './BookCovers';
import { BlockRenderer } from './BlockRenderer';
import { MathText } from './MathText';

type ReaderTab = 'cover' | 'contents' | 'reader' | 'index';

interface BookReaderProps {
  units: BookUnit[];
  activeUnitNumber: number;
  onSelectUnit: (unitNum: number) => void;
  mode: PedagogicalMode;
  onChangeMode: (m: PedagogicalMode) => void;
  onOpenPrintBook: (scope: 'all' | number) => void;
  onDownloadPdf: (scope: 'all' | number) => void;
  isExportingPdf: boolean;
}

export const BookReader: React.FC<BookReaderProps> = ({
  units,
  activeUnitNumber,
  onSelectUnit,
  mode,
  onChangeMode,
  onOpenPrintBook,
  onDownloadPdf,
  isExportingPdf,
}) => {
  const [tab, setTab] = useState<ReaderTab>('reader');
  const [indexQuery, setIndexQuery] = useState('');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [revealedModelAnswers, setRevealedModelAnswers] = useState<Record<string, boolean>>({});

  const activeUnit = useMemo(
    () => units.find((u) => u.unitNumber === activeUnitNumber) ?? units[0],
    [units, activeUnitNumber],
  );

  const allIndexTerms = useMemo(() => {
    return units
      .flatMap((u) =>
        u.indexTerms.map((t) => ({
          ...t,
          unitNumber: u.unitNumber,
          unitTitle: u.title,
        })),
      )
      .sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }));
  }, [units]);

  const filteredIndex = useMemo(() => {
    const q = indexQuery.trim().toLowerCase();
    if (!q) return allIndexTerms;
    return allIndexTerms.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        (item.subterm ?? '').toLowerCase().includes(q) ||
        item.unitTitle.toLowerCase().includes(q),
    );
  }, [allIndexTerms, indexQuery]);

  const jumpToSection = (unitNumber: number, sectionId: string) => {
    onSelectUnit(unitNumber);
    setTab('reader');
    setTimeout(() => {
      const el = document.getElementById(`section-${sectionId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleSelectAnswer = (qid: string, optIdx: number) => {
    if (quizAnswers[qid] !== undefined) return;
    setQuizAnswers((prev) => ({ ...prev, [qid]: optIdx }));
  };

  const resetUnitQuiz = (unit: BookUnit) => {
    setQuizAnswers((prev) => {
      const next = { ...prev };
      for (const q of unit.quiz) delete next[q.id];
      return next;
    });
  };

  return (
    <div className={`min-h-screen bg-[#F8F7F3] text-slate-900 overflow-x-clip mode-${mode}`}>
      {/* Top Bar Contract: Zone 1 Brand — Zone 2 4 Nav Links — Zone 3 1 Primary CTA */}
      <header className="border-b border-stone-300 bg-white">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3 sm:gap-8">
          <button
            type="button"
            onClick={() => setTab('cover')}
            className="font-editorial text-base sm:text-xl font-bold tracking-tight text-slate-900 truncate min-w-0 cursor-pointer"
          >
            Chemistry XI · Master Edition
          </button>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600" aria-label="Book navigation">
            <button
              type="button"
              onClick={() => setTab('cover')}
              className={`whitespace-nowrap shrink-0 cursor-pointer pb-0.5 transition-colors ${
                tab === 'cover' ? 'text-blue-900 border-b-2 border-blue-900 font-semibold' : 'hover:text-slate-900'
              }`}
            >
              Book Cover
            </button>
            <button
              type="button"
              onClick={() => setTab('contents')}
              className={`whitespace-nowrap shrink-0 cursor-pointer pb-0.5 transition-colors ${
                tab === 'contents' ? 'text-blue-900 border-b-2 border-blue-900 font-semibold' : 'hover:text-slate-900'
              }`}
            >
              Contents &amp; SLOs
            </button>
            <button
              type="button"
              onClick={() => setTab('reader')}
              className={`whitespace-nowrap shrink-0 cursor-pointer pb-0.5 transition-colors ${
                tab === 'reader' ? 'text-blue-900 border-b-2 border-blue-900 font-semibold' : 'hover:text-slate-900'
              }`}
            >
              Study Reader
            </button>
            <button
              type="button"
              onClick={() => setTab('index')}
              className={`whitespace-nowrap shrink-0 cursor-pointer pb-0.5 transition-colors ${
                tab === 'index' ? 'text-blue-900 border-b-2 border-blue-900 font-semibold' : 'hover:text-slate-900'
              }`}
            >
              Subject Index
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onDownloadPdf('all')}
              disabled={isExportingPdf}
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-md bg-[#0B1528] px-3 sm:px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{isExportingPdf ? 'Building PDF...' : 'Download Full PDF'}</span>
              <span className="sm:hidden">{isExportingPdf ? 'PDF...' : 'PDF'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Strip */}
      <div className="md:hidden border-b border-stone-200 bg-white px-4 py-2 flex items-center gap-3 overflow-x-auto text-xs font-medium">
        {(['cover', 'contents', 'reader', 'index'] as ReaderTab[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-2.5 py-1.5 rounded whitespace-nowrap ${
              tab === t ? 'bg-[#0B1528] text-white' : 'text-slate-700 bg-stone-100'
            }`}
          >
            {t === 'cover' ? 'Cover' : t === 'contents' ? 'Contents' : t === 'reader' ? 'Reader' : 'Index'}
          </button>
        ))}
      </div>

      {/* COVER TAB */}
      {tab === 'cover' && (
        <main className="mx-auto max-w-[1280px] px-6 py-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-300 pb-6 mb-8">
            <div>
              <p className="text-xs font-mono-data uppercase tracking-widest text-blue-900">
                Complete Hardcover &amp; Print Layout Preview
              </p>
              <h1 className="font-editorial text-3xl font-bold text-slate-900 mt-1">
                Outer Front &amp; Back Covers
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenPrintBook('all')}
                className="inline-flex items-center gap-2 rounded-md border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-stone-50 cursor-pointer whitespace-nowrap"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                Inspect Full Paginated Book
              </button>
              <button
                type="button"
                onClick={() => setTab('reader')}
                className="inline-flex items-center gap-2 rounded-md bg-blue-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Start Reading Unit {activeUnit.unitNumber}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 justify-items-center">
            <div className="origin-top scale-[0.68] sm:scale-[0.76] shadow-2xl border border-stone-300 -mb-[85mm] sm:-mb-[65mm]">
              <OuterFrontCover totalUnits={units.length} />
            </div>
            <div className="origin-top scale-[0.68] sm:scale-[0.76] shadow-2xl border border-stone-300 -mb-[85mm] sm:-mb-[65mm]">
              <OuterBackCover totalUnits={units.length} />
            </div>
          </div>
        </main>
      )}

      {/* CONTENTS & ASSESSMENT FRAMEWORK TAB */}
      {tab === 'contents' && (
        <main className="mx-auto max-w-[1160px] px-6 py-10 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-300 pb-5">
            <div>
              <p className="text-xs font-mono-data uppercase tracking-widest text-blue-900">
                Table of Contents &amp; Summative Scope
              </p>
              <h1 className="font-editorial text-3xl font-bold text-slate-900 mt-1">
                Book Chapters &amp; Excluded Formative/PBA Audit
              </h1>
            </div>
            <button
              type="button"
              onClick={() => onOpenPrintBook('all')}
              className="inline-flex items-center gap-2 rounded-md border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-stone-50 cursor-pointer whitespace-nowrap"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Open Paginated Book with Page Numbers
            </button>
          </div>

          <div className="rounded-lg border border-amber-300 bg-[#FFFDF5] p-4 text-sm text-slate-800">
            <p className="font-semibold text-amber-950 mb-1">Unit 1 Excluded (100% Formative)</p>
            <p>{EXCLUDED_UNIT_1_NOTE}</p>
          </div>

          <div className="space-y-6">
            {units.map((u) => (
              <section key={u.unitNumber} className="rounded-lg border border-stone-300 bg-white p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-4">
                  <div>
                    <p className="text-xs font-mono-data uppercase tracking-wider text-blue-900">
                      Unit {u.unitNumber} · {u.domain} · {u.slos.length} Summative SLOs
                    </p>
                    <h2 className="font-editorial text-2xl font-bold text-slate-900 mt-1">
                      <MathText text={u.title} />
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      <MathText text={u.subtitle} />
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenPrintBook(u.unitNumber)}
                      className="rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-stone-50 cursor-pointer whitespace-nowrap"
                    >
                      Unit Print View
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectUnit(u.unitNumber);
                        setTab('reader');
                      }}
                      className="rounded-md bg-blue-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer whitespace-nowrap"
                    >
                      Open Unit {u.unitNumber}
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {u.sections.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => jumpToSection(u.unitNumber, s.id)}
                      className="text-left rounded border border-stone-200 bg-stone-50/70 px-3.5 py-2.5 hover:border-blue-400 hover:bg-blue-50/40 transition-colors cursor-pointer"
                    >
                      <span className="font-mono-data text-xs font-semibold text-blue-900">{s.sectionCode}</span>
                      <p className="font-medium text-sm text-slate-900 mt-0.5">
                        <MathText text={s.title} />
                      </p>
                    </button>
                  ))}
                </div>

                {u.excludedFormativeOrPba.length > 0 && (
                  <div className="mt-4 border-t border-stone-200 pt-3 text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">Excluded from this unit: </span>
                    <MathText text={u.excludedFormativeOrPba.join(' · ')} />
                  </div>
                )}
              </section>
            ))}
          </div>
        </main>
      )}

      {/* READER TAB */}
      {tab === 'reader' && (
        <>
          {/* Workspace Toolbar */}
          <div className="sticky top-0 z-30 border-b border-stone-300 bg-white/95 backdrop-blur">
            <div className="mx-auto max-w-[1380px] px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto min-w-0">
                <label htmlFor="unit-selector" className="text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0">
                  Active Unit
                </label>
                <select
                  id="unit-selector"
                  value={activeUnit.unitNumber}
                  onChange={(e) => onSelectUnit(Number(e.target.value))}
                  className="w-full sm:w-auto max-w-full min-w-0 flex-1 rounded-md border border-stone-300 bg-white px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900 truncate"
                >
                  {units.map((u) => (
                    <option key={u.unitNumber} value={u.unitNumber}>
                      Unit {u.unitNumber}: {u.title}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => onOpenPrintBook('all')}
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-stone-100 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  Book &amp; Page Index View
                </button>
              </div>

              {/* Pedagogical Mode Switcher */}
              <div className="flex items-center gap-1 rounded-lg bg-stone-100 p-1" role="group" aria-label="Study display mode">
                {(
                  [
                    { id: 'both', label: 'Show Both' },
                    { id: 'lecture', label: 'Lecture Only' },
                    { id: 'notes', label: 'Notes Only' },
                  ] as Array<{ id: PedagogicalMode; label: string }>
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeMode(opt.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      mode === opt.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-[270px_1fr] gap-6 sm:gap-8 items-start">
            {/* Left Sidebar Outline */}
            <aside className="hidden lg:block sticky top-16 rounded-lg border border-stone-300 bg-white p-4">
              <p className="text-[11px] font-mono-data uppercase tracking-widest text-slate-500 mb-2">
                Unit {activeUnit.unitNumber} Outline
              </p>
              <nav className="space-y-1 text-xs" aria-label="Unit sections">
                {activeUnit.sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#section-${s.id}`}
                    className="block rounded px-2.5 py-1.5 text-slate-700 hover:bg-stone-100 hover:text-blue-900 transition-colors"
                  >
                    <span className="font-mono-data font-semibold text-blue-900 mr-1.5">{s.sectionCode}</span>
                    <MathText text={s.title} />
                  </a>
                ))}
                <a
                  href={`#unit-${activeUnit.unitNumber}-summary`}
                  className="block rounded px-2.5 py-1.5 text-slate-700 hover:bg-stone-100 hover:text-blue-900 font-medium"
                >
                  Master Comparison Table
                </a>
                <a
                  href={`#unit-${activeUnit.unitNumber}-quiz`}
                  className="block rounded px-2.5 py-1.5 text-slate-700 hover:bg-stone-100 hover:text-blue-900 font-medium"
                >
                  Conceptual Checkup Quiz
                </a>
                <a
                  href={`#unit-${activeUnit.unitNumber}-exam`}
                  className="block rounded px-2.5 py-1.5 text-slate-700 hover:bg-stone-100 hover:text-blue-900 font-medium"
                >
                  Board SRQ &amp; ERQ Practice
                </a>
              </nav>

              <div className="mt-5 pt-4 border-t border-stone-200 space-y-2">
                <button
                  type="button"
                  onClick={() => onDownloadPdf(activeUnit.unitNumber)}
                  disabled={isExportingPdf}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-stone-50 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download Unit {activeUnit.unitNumber} PDF
                </button>
              </div>
            </aside>

            {/* Main Content Reading Column */}
            <main className="space-y-8 min-w-0">
              {/* Unit Hero Header */}
              <section className="rounded-lg border border-stone-300 bg-white p-4 sm:p-6 md:p-8 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-data text-blue-900 uppercase tracking-wider mb-2">
                  <span>Unit {activeUnit.unitNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeUnit.domain}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeUnit.slos.length} Summative SLOs</span>
                </div>
                <h1 className="font-editorial text-3xl md:text-4xl font-bold text-slate-900 text-balance">
                  <MathText text={activeUnit.title} />
                </h1>
                <p className="mt-2 text-base text-slate-600">
                  <MathText text={activeUnit.subtitle} />
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-slate-800 max-w-3xl">
                  <MathText text={activeUnit.overview} />
                </p>
              </section>

              {/* Sections */}
              {activeUnit.sections.map((sec) => (
                <section
                  key={sec.id}
                  id={`section-${sec.id}`}
                  className="rounded-lg border border-stone-300 bg-white p-4 sm:p-6 md:p-8 space-y-5 scroll-mt-20 min-w-0"
                >
                  <div className="border-b border-stone-200 pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-data text-slate-500 mb-1">
                      <span className="font-semibold text-blue-900 uppercase tracking-wider">{sec.sectionCode}</span>
                      <span>SLOs: {sec.sloRefs.join(' · ')}</span>
                    </div>
                    <h2 className="font-editorial text-2xl font-bold text-slate-900 text-balance">
                      <MathText text={sec.title} />
                    </h2>
                  </div>

                  <div className="space-y-5">
                    {sec.blocks.map((blk, bIdx) => (
                      <BlockRenderer key={bIdx} block={blk} />
                    ))}
                  </div>
                </section>
              ))}

              {/* Master Summary Table */}
              <section
                id={`unit-${activeUnit.unitNumber}-summary`}
                className="rounded-lg border border-stone-300 bg-white p-6 md:p-8 scroll-mt-20"
              >
                <h2 className="font-editorial text-2xl font-bold text-slate-900 mb-4">
                  Master Quick-Reference Comparison
                </h2>
                <BlockRenderer
                  block={{
                    type: 'table',
                    tableNo: `Table ${activeUnit.unitNumber}.M`,
                    title: activeUnit.masterSummary.title,
                    headers: activeUnit.masterSummary.headers,
                    rows: activeUnit.masterSummary.rows,
                  }}
                />
              </section>

              {/* Interactive Checkup Quiz */}
              <section
                id={`unit-${activeUnit.unitNumber}-quiz`}
                className="rounded-lg border border-stone-300 bg-white p-6 md:p-8 scroll-mt-20"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-3 mb-5">
                  <div>
                    <p className="text-xs font-mono-data uppercase tracking-wider text-blue-900">
                      Self-Assessment Checkup
                    </p>
                    <h2 className="font-editorial text-2xl font-bold text-slate-900">
                      Unit {activeUnit.unitNumber} Conceptual MCQ Quiz
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => resetUnitQuiz(activeUnit)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-stone-50 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset Quiz
                  </button>
                </div>

                <div className="space-y-5">
                  {activeUnit.quiz.map((q, qIdx) => {
                    const picked = quizAnswers[q.id];
                    const answered = picked !== undefined;
                    return (
                      <div key={q.id} className="rounded-lg border border-stone-200 bg-stone-50/60 p-4">
                        <p className="font-semibold text-slate-900 mb-3 text-[15px]">
                          {qIdx + 1}. <MathText text={q.question} />
                        </p>
                        <div className="grid gap-2">
                          {q.options.map((opt, oIdx) => {
                            const isCorrect = oIdx === q.correctIndex;
                            const isPicked = picked === oIdx;
                            let cls = 'border-stone-300 bg-white text-slate-800 hover:border-blue-500 hover:bg-blue-50/40';
                            if (answered) {
                              if (isCorrect) {
                                cls = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold';
                              } else if (isPicked) {
                                cls = 'border-red-600 bg-red-50 text-red-950';
                              } else {
                                cls = 'border-stone-200 bg-white text-slate-500';
                              }
                            }
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                disabled={answered}
                                onClick={() => handleSelectAnswer(q.id, oIdx)}
                                className={`flex items-center justify-between gap-3 text-left rounded-md border px-3.5 py-2.5 text-sm transition-colors ${cls} ${
                                  !answered ? 'cursor-pointer' : 'cursor-default'
                                }`}
                              >
                                <span>
                                  <span className="font-mono-data font-semibold mr-2">
                                    {String.fromCharCode(65 + oIdx)}.
                                  </span>
                                  <MathText text={opt} />
                                </span>
                                {answered && isCorrect && (
                                  <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                                )}
                                {answered && isPicked && !isCorrect && (
                                  <XCircle className="h-4 w-4 text-red-700 shrink-0" aria-hidden="true" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                        {answered && (
                          <div
                            className={`mt-3 rounded border px-3.5 py-2.5 text-sm ${
                              picked === q.correctIndex
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                                : 'border-red-200 bg-red-50 text-red-950'
                            }`}
                          >
                            <strong>{picked === q.correctIndex ? 'Correct:' : 'Review:'}</strong>{' '}
                            <MathText text={q.explanation} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* FBISE Board SRQ & ERQ Model Questions */}
              <section
                id={`unit-${activeUnit.unitNumber}-exam`}
                className="rounded-lg border border-stone-300 bg-white p-6 md:p-8 scroll-mt-20"
              >
                <p className="text-xs font-mono-data uppercase tracking-wider text-blue-900">
                  Sections B &amp; C Board Preparation
                </p>
                <h2 className="font-editorial text-2xl font-bold text-slate-900 mt-1 mb-5">
                  FBISE-Style SRQ &amp; ERQ Model Questions
                </h2>
                <div className="space-y-4">
                  {activeUnit.examQuestions.map((eq, idx) => {
                    const key = `${activeUnit.unitNumber}-eq-${idx}`;
                    const open = !!revealedModelAnswers[key];
                    return (
                      <div key={key} className="rounded-lg border border-stone-200 bg-stone-50/50 p-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1">
                            <span className="font-mono-data text-xs font-semibold text-blue-900">
                              {eq.type} · {eq.marks} Marks
                            </span>
                            <p className="font-medium text-slate-900 text-[15px] whitespace-pre-line">
                              <MathText text={eq.question} />
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedModelAnswers((prev) => ({ ...prev, [key]: !prev[key] }))
                            }
                            className="rounded border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-stone-100 cursor-pointer shrink-0 whitespace-nowrap"
                          >
                            {open ? 'Hide Solution' : 'Show Marking Scheme'}
                          </button>
                        </div>
                        {open && (
                          <ul className="mt-3 pt-3 border-t border-stone-200 list-disc pl-5 space-y-1.5 text-sm text-slate-800">
                            {eq.modelAnswer.map((line, lIdx) => (
                              <li key={lIdx} className="whitespace-pre-line">
                                <MathText text={line} />
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            </main>
          </div>
        </>
      )}

      {/* SUBJECT INDEX TAB */}
      {tab === 'index' && (
        <main className="mx-auto max-w-[1160px] px-6 py-10 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-300 pb-5">
            <div>
              <p className="text-xs font-mono-data uppercase tracking-widest text-blue-900">
                Alphabetical Concept Locator
              </p>
              <h1 className="font-editorial text-3xl font-bold text-slate-900 mt-1">
                Book Subject Index
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <label htmlFor="index-search" className="sr-only">
                  Filter index terms
                </label>
                <input
                  id="index-search"
                  type="text"
                  value={indexQuery}
                  onChange={(e) => setIndexQuery(e.target.value)}
                  placeholder="Search terms, laws, ions..."
                  className="rounded-md border border-stone-300 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-900"
                />
              </div>
              <button
                type="button"
                onClick={() => onOpenPrintBook('all')}
                className="rounded-md border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-stone-50 cursor-pointer whitespace-nowrap"
              >
                View Exact Page Numbers
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredIndex.map((entry, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => jumpToSection(entry.unitNumber, entry.sectionId)}
                className="flex items-baseline justify-between rounded-md border border-stone-200 bg-white px-4 py-3 text-left hover:border-blue-400 hover:bg-blue-50/30 transition-colors cursor-pointer"
              >
                <span>
                  <span className="font-semibold text-slate-900 text-sm">
                    <MathText text={entry.term} />
                  </span>
                  {entry.subterm && (
                    <span className="text-slate-600 text-xs italic">
                      , <MathText text={entry.subterm} />
                    </span>
                  )}
                </span>
                <span className="font-mono-data text-xs text-blue-900 shrink-0 ml-3">
                  Unit {entry.unitNumber} · §{entry.sectionId}
                </span>
              </button>
            ))}
          </div>
        </main>
      )}
    </div>
  );
};
