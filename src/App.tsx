import React, { useMemo, useState } from 'react';
import { BOOK_UNITS } from './data/bookCatalog';
import { PedagogicalMode } from './types/book';
import { BookReader } from './components/BookReader';
import { BookPrintView } from './components/BookPrintView';

function readInitialQuery() {
  const params = new URLSearchParams(window.location.search);
  const view: 'reader' | 'print' = params.get('view') === 'print' ? 'print' : 'reader';
  const unitParam = params.get('unit');
  const modeParam = params.get('mode');
  const printScope: 'all' | number =
    unitParam && /^\d{1,2}$/.test(unitParam) ? Number(unitParam) : 'all';
  const mode: PedagogicalMode =
    modeParam === 'lecture' || modeParam === 'notes' ? modeParam : 'both';
  return { view, printScope, mode };
}

export default function App() {
  const initial = useMemo(() => readInitialQuery(), []);
  const [viewMode, setViewMode] = useState<'reader' | 'print'>(initial.view);
  const [printScope, setPrintScope] = useState<'all' | number>(initial.printScope);
  const [activeUnitNumber, setActiveUnitNumber] = useState<number>(
    typeof initial.printScope === 'number' ? initial.printScope : BOOK_UNITS[0]?.unitNumber ?? 2,
  );
  const [pedagogicalMode, setPedagogicalMode] = useState<PedagogicalMode>(initial.mode);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const printUnits = useMemo(() => {
    if (printScope === 'all') return BOOK_UNITS;
    const found = BOOK_UNITS.filter((u) => u.unitNumber === printScope);
    return found.length > 0 ? found : BOOK_UNITS;
  }, [printScope]);

  const handleOpenPrintBook = (scope: 'all' | number) => {
    setPrintScope(scope);
    setViewMode('print');
    window.scrollTo({ top: 0 });
  };

  const handleDownloadPdf = async (scope: 'all' | number) => {
    setIsExportingPdf(true);
    setExportError(null);
    try {
      const unitStr = scope === 'all' ? 'all' : String(scope);
      const url = `/api/export-pdf?unit=${encodeURIComponent(unitStr)}&mode=${encodeURIComponent(pedagogicalMode)}`;
      const res = await fetch(url);
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({ error: 'PDF export failed' }));
        throw new Error(errBody.error || `HTTP ${res.status}`);
      }
      const blob = await res.blob();
      const downloadUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = downloadUrl;
      anchor.download =
        scope === 'all'
          ? 'Chemistry_XI_Master_Textbook_Complete.pdf'
          : `Chemistry_XI_Unit_${scope}.pdf`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(downloadUrl);
    } catch (err) {
      setExportError(err instanceof Error ? err.message : 'PDF download failed. Use Print / Browser PDF instead.');
    } finally {
      setIsExportingPdf(false);
    }
  };

  return (
    <>
      {exportError && (
        <div
          role="alert"
          className="no-print fixed bottom-4 right-4 z-50 max-w-md rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-900 shadow-lg flex items-center justify-between gap-4"
        >
          <span>{exportError}</span>
          <button
            type="button"
            onClick={() => setExportError(null)}
            className="font-semibold underline cursor-pointer shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {viewMode === 'print' ? (
        <BookPrintView
          units={printUnits}
          mode={pedagogicalMode}
          onBackToReader={() => setViewMode('reader')}
          onDownloadPdf={() => handleDownloadPdf(printScope)}
          isExportingPdf={isExportingPdf}
        />
      ) : (
        <BookReader
          units={BOOK_UNITS}
          activeUnitNumber={activeUnitNumber}
          onSelectUnit={setActiveUnitNumber}
          mode={pedagogicalMode}
          onChangeMode={setPedagogicalMode}
          onOpenPrintBook={handleOpenPrintBook}
          onDownloadPdf={handleDownloadPdf}
          isExportingPdf={isExportingPdf}
        />
      )}
    </>
  );
}
