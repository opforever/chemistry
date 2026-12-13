import test from 'node:test';
import assert from 'node:assert/strict';
import { packBlocksIntoPages, buildAlphabeticalIndex } from './pagination';

test('packs blocks into pages respecting max height and chapter breaks', () => {
  const result = packBlocksIntoPages(
    [
      { id: 'u2-open', unitNumber: 2, sectionId: '2.1', heightPx: 400, forceBreakBefore: true, runningHeader: 'Unit 2' },
      { id: 'u2-lec', unitNumber: 2, sectionId: '2.1', heightPx: 500 },
      { id: 'u2-fig', unitNumber: 2, sectionId: '2.2', figureNo: 'Fig. 2.1', figureTitle: 'Bohr Model', heightPx: 300 },
      { id: 'u3-open', unitNumber: 3, sectionId: '3.1', heightPx: 300, forceBreakBefore: true, runningHeader: 'Unit 3' },
    ],
    950,
    12,
  );

  assert.equal(result.totalPages, 3);
  assert.equal(result.unitStartPages[2], 1);
  assert.equal(result.sectionStartPages['2.1'], 1);
  assert.equal(result.sectionStartPages['2.2'], 2);
  assert.equal(result.unitStartPages[3], 3);
  assert.deepEqual(result.figurePages, [
    { figureNo: 'Fig. 2.1', title: 'Bohr Model', pageNumber: 2, unitNumber: 2 },
  ]);
});

test('builds sorted alphabetical index with page offset applied', () => {
  const index = buildAlphabeticalIndex(
    [
      { term: 'Quantum numbers', sectionId: '2.2' },
      { term: 'Aufbau principle', sectionId: '2.3' },
      { term: 'Quantum numbers', subterm: 'spin', sectionId: '2.2' },
      { term: 'Aufbau principle', sectionId: '2.3' },
    ],
    { '2.2': 5, '2.3': 8 },
    10,
  );

  assert.equal(index.length, 3);
  assert.equal(index[0].term, 'Aufbau principle');
  assert.deepEqual(index[0].pages, [18]);
  assert.equal(index[1].term, 'Quantum numbers');
  assert.deepEqual(index[1].pages, [15]);
  assert.equal(index[2].subterm, 'spin');
  assert.deepEqual(index[2].pages, [15]);
});
