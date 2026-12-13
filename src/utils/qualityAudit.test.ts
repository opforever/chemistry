import test from 'node:test';
import assert from 'node:assert/strict';
import { BOOK_UNITS } from '../data/bookCatalog';
import { REGISTERED_DIAGRAM_IDS } from '../components/DiagramRenderer';
import { auditUnitQuality } from './qualityAudit';
import { buildAlphabeticalIndex, packBlocksIntoPages } from './pagination';

const FORBIDDEN_FORMATIVE_AND_PBA_SLOS = new Set([
  'C-11-A-01',
  'C-11-B-28',
  'C-11-B-39',
  'C-11-B-59',
  'C-11-B-60',
  'C-11-B-61',
  'C-11-B-66',
  'C-11-B-69',
  'C-11-B-70',
  'C-11-B-71',
  'C-11-B-72',
  'C-11-B-81',
  'C-11-B-95',
  'C-11-B-96',
  'C-11-B-97',
  'C-11-B-103',
  'C-11-B-111',
  'C-11-B-121',
  'C-11-B-123',
  'C-11-B-124',
  'C-11-B-145',
  'C-11-B-146',
  'C-11-C-19',
  'C-11-C-20',
  'C-11-C-21',
  'C-11-C-27',
  'C-11-C-28',
  'C-11-C-30',
  'C-11-C-31',
  'C-11-C-32',
  'C-11-C-33',
  'C-11-C-34',
  'C-11-C-36',
  'C-11-C-37',
  'C-11-C-38',
  'C-11-C-39',
  'C-11-C-40',
  'C-11-D-01',
  'C-11-D-03',
  'C-11-D-04',
  'C-11-D-05',
  'C-11-D-07',
  'C-11-D-08',
  'C-11-D-09',
  'C-11-D-10',
  'C-11-D-11',
  'C-11-D-12',
  'C-11-D-13',
  'C-11-D-14',
  'C-11-D-15',
  'C-11-D-16',
  'C-11-D-17',
  'C-11-D-18',
  'C-11-D-19',
  'C-11-D-20',
  'C-11-D-22',
  'C-11-E-23',
  'C-11-E-63',
  'C-11-F-01',
  'C-11-F-02',
  'C-11-F-03',
  'C-11-F-04',
  'C-11-F-05',
  'C-11-F-06',
  'C-11-F-08',
  'C-11-F-09',
  'C-11-F-10',
  'C-11-F-11',
]);

test('all 21 units (Units 2 to 22) pass summative SLO coverage, LaTeX balance, diagram registration, and index integrity', () => {
  assert.equal(BOOK_UNITS.length, 21, 'Expected all 21 summative units (Units 2 to 22)');
  assert.deepEqual(
    BOOK_UNITS.map((u) => u.unitNumber),
    Array.from({ length: 21 }, (_, idx) => idx + 2),
    'Units must be sequentially numbered 2 through 22',
  );

  const registeredDiagrams = new Set(REGISTERED_DIAGRAM_IDS);

  for (const unit of BOOK_UNITS) {
    assert.ok(unit.unitNumber >= 2, 'Unit 1 must be excluded');
    for (const slo of unit.slos) {
      assert.equal(
        FORBIDDEN_FORMATIVE_AND_PBA_SLOS.has(slo.code),
        false,
        `Forbidden formative/PBA SLO ${slo.code} found in Unit ${unit.unitNumber}`,
      );
      assert.equal(slo.code.startsWith('C-11-G-'), false, `PBA SLO ${slo.code} forbidden`);
    }

    const sectionIds = new Set(unit.sections.map((s) => s.id));
    for (const term of unit.indexTerms) {
      assert.ok(
        sectionIds.has(term.sectionId),
        `Unit ${unit.unitNumber} index term "${term.term}" references missing section "${term.sectionId}"`,
      );
    }

    for (const sec of unit.sections) {
      for (const blk of sec.blocks) {
        if (blk.type === 'diagram') {
          assert.ok(
            registeredDiagrams.has(blk.diagramId),
            `Unit ${unit.unitNumber} diagram "${blk.diagramId}" is not registered in DIAGRAM_REGISTRY`,
          );
        }
      }
    }

    for (const q of unit.quiz) {
      assert.ok(q.options.length >= 4, `Quiz ${q.id} must have at least 4 options`);
      assert.ok(
        q.correctIndex >= 0 && q.correctIndex < q.options.length,
        `Quiz ${q.id} correctIndex ${q.correctIndex} out of bounds`,
      );
    }

    const report = auditUnitQuality(unit.unitNumber);
    assert.deepEqual(report.uncoveredSlos, [], `Unit ${unit.unitNumber} has uncovered SLOs`);
    assert.deepEqual(report.latexSyntaxErrors, [], `Unit ${unit.unitNumber} has LaTeX errors`);
    assert.ok(report.lectureBlockCount >= 1, `Unit ${unit.unitNumber} missing lectures`);
    assert.ok(report.notebookBlockCount >= 1, `Unit ${unit.unitNumber} missing notes`);
    assert.ok(report.quizCount >= 3, `Unit ${unit.unitNumber} needs at least 3 MCQs`);
    assert.ok(report.examQuestionCount >= 1, `Unit ${unit.unitNumber} needs SRQ/ERQ practice`);
    assert.ok(report.indexTermCount >= 3, `Unit ${unit.unitNumber} needs subject index entries`);

    const checkNoBrokenStrings = (v: unknown, loc: string) => {
      if (typeof v === 'string') {
        assert.equal(
          /[\t\r\f\b\v\x00-\x09\x0b-\x1f]/.test(v),
          false,
          `Unexpected control character in ${loc}`,
        );
        const mathSegs = v.match(/\$[^$]*\$/g);
        if (mathSegs) {
          for (const seg of mathSegs) {
            assert.equal(
              /(?<![\\a-zA-Z])(ext\{|rac\{|ightarrow|xrightarrow|imes\b|alpha\b|beta\b|gamma\b|delta\b|Delta\b|theta\b|lambda\b|sigma\b|pi\b)/.test(
                seg,
              ),
              false,
              `Unescaped LaTeX command in ${loc}: ${seg}`,
            );
          }
        }
      } else if (Array.isArray(v)) {
        v.forEach((item, idx) => checkNoBrokenStrings(item, `${loc}[${idx}]`));
      } else if (v && typeof v === 'object') {
        for (const [k, val] of Object.entries(v)) {
          checkNoBrokenStrings(val, `${loc}.${k}`);
        }
      }
    };
    checkNoBrokenStrings(unit, `Unit${unit.unitNumber}`);
  }
});

test('pagination and alphabetical subject index resolve page numbers accurately', () => {
  const result = packBlocksIntoPages(
    [
      { id: 'u2-opener', unitNumber: 2, heightPx: 400, forceBreakBefore: true },
      { id: 'sec-2.1-a', unitNumber: 2, sectionId: '2.1', heightPx: 400 },
      { id: 'sec-2.2-a', unitNumber: 2, sectionId: '2.2', figureNo: 'Fig 2.1', figureTitle: 'Mass Spec', heightPx: 400 },
      { id: 'u3-opener', unitNumber: 3, heightPx: 350, forceBreakBefore: true },
      { id: 'sec-3.1-a', unitNumber: 3, sectionId: '3.1', tableNo: 'Table 3.1', tableTitle: 'VSEPR', heightPx: 300 },
    ],
    935,
    10,
  );

  assert.equal(result.totalPages, 3);
  assert.equal(result.unitStartPages[2], 1);
  assert.equal(result.sectionStartPages['2.1'], 1);
  assert.equal(result.sectionStartPages['2.2'], 2);
  assert.equal(result.unitStartPages[3], 3);
  assert.equal(result.figurePages[0]?.pageNumber, 2);
  assert.equal(result.tablePages[0]?.pageNumber, 3);

  const index = buildAlphabeticalIndex(
    [
      { term: 'VSEPR Geometry', sectionId: '3.1' },
      { term: 'Aufbau Principle', sectionId: '2.2' },
    ],
    result.sectionStartPages,
  );
  assert.equal(index[0].term, 'Aufbau Principle');
  assert.deepEqual(index[0].pages, [2]);
  assert.equal(index[1].term, 'VSEPR Geometry');
  assert.deepEqual(index[1].pages, [3]);
});
