import React from 'react';

interface CoverProps {
  totalUnits: number;
  totalPages?: number;
  singleUnitLabel?: string;
}

export const OuterFrontCover: React.FC<CoverProps> = ({ totalUnits, totalPages, singleUnitLabel }) => {
  return (
    <div className="a4-sheet relative flex flex-col justify-between bg-[#0B1528] text-[#F8F6F0] p-[22mm] select-none">
      {/* Subtle architectural foil border */}
      <div className="pointer-events-none absolute inset-[10mm] border border-[#C8A45D]/55" />
      <div className="pointer-events-none absolute inset-[12.5mm] border border-[#C8A45D]/25" />

      {/* Top Edition Kicker */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#C8A45D]/30 pb-4 text-[11px] tracking-[0.22em] uppercase text-[#E5D3A8]">
        <span>Grade XI · HSSC-I Summative Theory</span>
        <span className="font-mono-data">NCP 2022–23 Edition</span>
      </div>

      {/* Center Emblem & Architectural Vector Art */}
      <div className="relative z-10 my-auto flex flex-col items-center text-center">
        <div className="mb-8 w-[64mm] h-[64mm] rounded-full border border-[#C8A45D]/40 p-2 bg-[#08101F] flex items-center justify-center overflow-hidden shadow-2xl">
          <img
            src="/src/assets/images/book_back_emblem_1797097819356.jpg"
            alt="Hexagonal orbital crest emblem"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-full"
          />
        </div>

        <p className="text-xs tracking-[0.26em] uppercase text-[#C8A45D] font-semibold mb-3">
          Conceptual Lectures · Exam Notebook · Errata &amp; Diagrams
        </p>

        <h1 className="font-editorial text-[40px] leading-[1.12] font-bold text-[#FBF9F5] max-w-[148mm] tracking-tight">
          Principles of Modern Chemistry
        </h1>

        <p className="mt-4 text-base text-[#CBD5E1] max-w-[132mm] leading-relaxed">
          Complete Rewritten Theoretical Compendium for Grade XI — Atomic Structure through Energy &amp; Organic Synthesis
        </p>

        <div className="mt-8 w-24 h-px bg-[#C8A45D]/70" />

        <div className="mt-6 flex items-center gap-4 text-xs tracking-[0.14em] uppercase text-[#E5D3A8]/90 font-mono-data">
          <span>{singleUnitLabel ?? `Units 2 – 22 (${totalUnits} Summative Units)`}</span>
          <span aria-hidden="true">·</span>
          <span>Formative &amp; PBA Excluded</span>
          {totalPages ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{totalPages} Pages</span>
            </>
          ) : null}
        </div>
      </div>

      {/* Bottom Publisher Strip */}
      <div className="relative z-10 border-t border-[#C8A45D]/30 pt-4 flex items-center justify-between text-xs text-[#CBD5E1]/85">
        <span>Aligned with FBISE Assessment Framework (2024 Scheme)</span>
        <span className="font-mono-data text-[#E5D3A8]">Master Reference Edition</span>
      </div>
    </div>
  );
};

export const InsideTitlePage: React.FC<CoverProps> = ({ totalUnits, totalPages, singleUnitLabel }) => {
  return (
    <div className="a4-sheet flex flex-col justify-between bg-[#FBF9F5] text-[#141821] p-[24mm]">
      <div className="border-b border-stone-300 pb-4 flex justify-between items-baseline text-xs tracking-[0.18em] uppercase text-stone-500">
        <span>Inside Title &amp; Academic Colophon</span>
        <span className="font-mono-data">HSSC-I · Theory Compendium</span>
      </div>

      <div className="my-auto max-w-[140mm]">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-900 mb-3">
          Federal Board Grade XI Curriculum (2022–2023)
        </p>
        <h1 className="font-editorial text-[36px] leading-[1.15] font-bold text-slate-900">
          Principles of Modern Chemistry
        </h1>
        <p className="font-editorial italic text-xl text-slate-600 mt-2">
          A Dual-Layer Lecture &amp; Exam-Ready Notebook Textbook
        </p>

        <div className="mt-8 border-t border-b border-stone-300 py-6 space-y-3 text-sm text-slate-700 leading-relaxed">
          <p>
            <strong className="text-slate-900">Pedagogical Structure:</strong> Every topic opens with an intuitive{' '}
            <em>Teacher&apos;s Lecture</em> building first-principles mental models, followed by custom vector diagrams,{' '}
            <em>Exam Notebook</em> definitions and derivations in LaTeX, <em>Textbook Errata &amp; Trap Alerts</em>{' '}
            correcting errors in the source print edition, worked numerical problems, and board-aligned practice.
          </p>
          <p>
            <strong className="text-slate-900">Scope &amp; Filtering:</strong> Strictly covers every{' '}
            <strong>Summative Theory SLO</strong> for{' '}
            {singleUnitLabel ?? `Unit 2 through Unit 22 (${totalUnits} units total)`}. Unit 1 (History of Chemistry)
            and all Formative / Practical-Based Assessment (PBA) topics have been excluded in strict compliance with the
            FBISE Assessment Framework.
          </p>
        </div>
      </div>

      <div className="border-t border-stone-300 pt-5 grid grid-cols-2 gap-6 text-xs text-slate-600 leading-relaxed">
        <div>
          <p className="font-semibold text-slate-900 uppercase tracking-wider mb-1">Edition Specifications</p>
          <p>Typeset in Fraunces, Plus Jakarta Sans &amp; KaTeX Mathematical Notation.</p>
          <p>Format: A4 Portrait ({totalPages ? `${totalPages} paginated sheets` : 'Dynamic Pagination'}).</p>
        </div>
        <div>
          <p className="font-semibold text-slate-900 uppercase tracking-wider mb-1">Accuracy &amp; Errata Policy</p>
          <p>Every equation, configuration, thermodynamic sign, and IUPAC name has been independently verified against IUPAC standards.</p>
        </div>
      </div>
    </div>
  );
};

export const OuterBackCover: React.FC<CoverProps> = ({ totalUnits, totalPages, singleUnitLabel }) => {
  return (
    <div className="a4-sheet relative flex flex-col justify-between bg-[#0B1528] text-[#F8F6F0] p-[22mm] select-none">
      <div className="pointer-events-none absolute inset-[10mm] border border-[#C8A45D]/45" />

      <div className="relative z-10 flex justify-between items-center border-b border-[#C8A45D]/30 pb-4 text-xs tracking-[0.2em] uppercase text-[#E5D3A8]">
        <span>Principles of Modern Chemistry</span>
        <span className="font-mono-data">Grade XI · Back Cover</span>
      </div>

      <div className="relative z-10 my-auto max-w-[145mm] mx-auto text-center">
        <div className="mx-auto mb-8 w-28 h-28 rounded-full border border-[#C8A45D]/40 p-1.5 overflow-hidden bg-[#08101F]">
          <img
            src="/src/assets/images/book_back_emblem_1797097819356.jpg"
            alt="Publisher seal"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-full"
          />
        </div>

        <h2 className="font-editorial text-2xl font-semibold text-[#FBF9F5] mb-4">
          Designed for Deep Conceptual Mastery
        </h2>
        <p className="text-sm text-[#CBD5E1] leading-relaxed mb-6">
          Instead of expecting students to memorize disconnected paragraphs, this volume separates conceptual intuition
          (Teacher&apos;s Lecture) from concise board-examination precision (Exam Notebook), while documenting every known
          typographical and scientific mistake in standard print scans.
        </p>

        <div className="grid grid-cols-3 gap-4 border-t border-b border-[#C8A45D]/30 py-5 text-left text-xs">
          <div>
            <p className="text-[#E5D3A8] font-semibold uppercase tracking-wider mb-1">Coverage</p>
            <p className="text-slate-300">
              {singleUnitLabel ?? `${totalUnits} Summative Theory Units (Units 2–22)`}
            </p>
          </div>
          <div>
            <p className="text-[#E5D3A8] font-semibold uppercase tracking-wider mb-1">Visuals</p>
            <p className="text-slate-300">Vector Orbital, Thermodynamic, Kinetic &amp; Mechanism Diagrams</p>
          </div>
          <div>
            <p className="text-[#E5D3A8] font-semibold uppercase tracking-wider mb-1">Navigation</p>
            <p className="text-slate-300">
              Full Table of Contents, List of Figures &amp; Alphabetical Index ({totalPages ?? 'Paginated'} pp.)
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-[#C8A45D]/30 pt-4 flex items-center justify-between text-xs text-slate-400 font-mono-data">
        <span>CHEM-XI-NCP-2024 · THEORY EDITION</span>
        <span>A4 ARCHIVAL PRINT FORMAT</span>
      </div>
    </div>
  );
};
