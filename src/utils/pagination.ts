export interface MeasurableBlock {
  id: string;
  unitNumber?: number;
  sectionId?: string;
  figureNo?: string;
  figureTitle?: string;
  tableNo?: string;
  tableTitle?: string;
  heightPx: number;
  forceBreakBefore?: boolean;
  runningHeader?: string;
}

export interface PageAllocation {
  pageNumber: number;
  runningHeader: string;
  blockIds: string[];
  usedHeightPx: number;
}

export interface BookPaginationResult {
  pages: PageAllocation[];
  unitStartPages: Record<number, number>;
  sectionStartPages: Record<string, number>;
  figurePages: Array<{ figureNo: string; title: string; pageNumber: number; unitNumber?: number }>;
  tablePages: Array<{ tableNo: string; title: string; pageNumber: number; unitNumber?: number }>;
  totalPages: number;
}

/**
 * Packs measured DOM blocks into deterministic A4 body pages without splitting
 * atomic pedagogical blocks (lectures, diagrams, tables, trap alerts, examples).
 */
export function packBlocksIntoPages(
  blocks: MeasurableBlock[],
  maxBodyHeightPx: number,
  blockGapPx = 12,
): BookPaginationResult {
  const pages: PageAllocation[] = [];
  const unitStartPages: Record<number, number> = {};
  const sectionStartPages: Record<string, number> = {};
  const figurePages: Array<{ figureNo: string; title: string; pageNumber: number; unitNumber?: number }> = [];
  const tablePages: Array<{ tableNo: string; title: string; pageNumber: number; unitNumber?: number }> = [];

  let currentPage: PageAllocation | null = null;

  const startNewPage = (header: string): PageAllocation => {
    const nextNum = pages.length + 1;
    const page: PageAllocation = {
      pageNumber: nextNum,
      runningHeader: header,
      blockIds: [],
      usedHeightPx: 0,
    };
    pages.push(page);
    return page;
  };

  for (const block of blocks) {
    const header = block.runningHeader ?? (block.unitNumber ? `Unit ${block.unitNumber}` : 'Chemistry XI Master Edition');

    if (currentPage === null) {
      currentPage = startNewPage(header);
    } else if (block.forceBreakBefore && currentPage.blockIds.length > 0) {
      currentPage = startNewPage(header);
    } else {
      const addedHeight = currentPage.blockIds.length > 0 ? block.heightPx + blockGapPx : block.heightPx;
      if (currentPage.blockIds.length > 0 && currentPage.usedHeightPx + addedHeight > maxBodyHeightPx) {
        currentPage = startNewPage(header);
      }
    }

    const active = currentPage;
    if (active.blockIds.length === 0 && block.runningHeader) {
      active.runningHeader = block.runningHeader;
    }
    const increment = active.blockIds.length > 0 ? block.heightPx + blockGapPx : block.heightPx;
    active.blockIds.push(block.id);
    active.usedHeightPx += increment;

    if (block.unitNumber !== undefined && unitStartPages[block.unitNumber] === undefined) {
      unitStartPages[block.unitNumber] = active.pageNumber;
    }
    if (block.sectionId && sectionStartPages[block.sectionId] === undefined) {
      sectionStartPages[block.sectionId] = active.pageNumber;
    }
    if (block.figureNo && block.figureTitle) {
      figurePages.push({
        figureNo: block.figureNo,
        title: block.figureTitle,
        pageNumber: active.pageNumber,
        unitNumber: block.unitNumber,
      });
    }
    if (block.tableNo && block.tableTitle) {
      tablePages.push({
        tableNo: block.tableNo,
        title: block.tableTitle,
        pageNumber: active.pageNumber,
        unitNumber: block.unitNumber,
      });
    }
  }

  return {
    pages,
    unitStartPages,
    sectionStartPages,
    figurePages,
    tablePages,
    totalPages: pages.length,
  };
}

export interface CompiledIndexEntry {
  term: string;
  subterm?: string;
  pages: number[];
}

export function buildAlphabeticalIndex(
  refs: Array<{ term: string; subterm?: string; sectionId: string }>,
  sectionStartPages: Record<string, number>,
  pageOffset = 0,
): CompiledIndexEntry[] {
  const map = new Map<string, { term: string; subterm?: string; pages: Set<number> }>();

  for (const ref of refs) {
    const rawPage = sectionStartPages[ref.sectionId];
    if (rawPage === undefined) continue;
    const pageNum = rawPage + pageOffset;
    const key = `${ref.term.toLowerCase()}||${(ref.subterm ?? '').toLowerCase()}`;
    const existing = map.get(key);
    if (existing) {
      existing.pages.add(pageNum);
    } else {
      map.set(key, {
        term: ref.term,
        subterm: ref.subterm,
        pages: new Set([pageNum]),
      });
    }
  }

  return Array.from(map.values())
    .map((entry) => ({
      term: entry.term,
      subterm: entry.subterm,
      pages: Array.from(entry.pages).sort((a, b) => a - b),
    }))
    .sort((a, b) => {
      const termCmp = a.term.localeCompare(b.term, 'en', { sensitivity: 'base' });
      if (termCmp !== 0) return termCmp;
      return (a.subterm ?? '').localeCompare(b.subterm ?? '', 'en', { sensitivity: 'base' });
    });
}
